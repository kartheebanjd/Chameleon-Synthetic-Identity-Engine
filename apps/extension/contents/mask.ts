import type { PlasmoCSConfig } from "plasmo";
import type { Persona } from "@chameleon/schemas";

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  run_at: "document_start",
  world: "MAIN"
};

function overrideProperties(persona: Persona) {
  try {
    Object.defineProperty(navigator, "userAgent", { get: () => persona.userAgent, configurable: true, enumerable: true });
    Object.defineProperty(navigator, "platform", { get: () => persona.platform, configurable: true, enumerable: true });
    Object.defineProperty(navigator, "hardwareConcurrency", { get: () => persona.hardwareConcurrency, configurable: true, enumerable: true });
    Object.defineProperty(navigator, "deviceMemory", { get: () => persona.deviceMemory, configurable: true, enumerable: true });
    
    Object.defineProperty(screen, "width", { get: () => persona.screenWidth, configurable: true, enumerable: true });
    Object.defineProperty(screen, "height", { get: () => persona.screenHeight, configurable: true, enumerable: true });

    if (persona.enableCanvasNoise) injectCanvasNoise();
    if (persona.enableWebGLNoise) injectWebGLNoise(persona);
    if (persona.enableAudioNoise) injectAudioNoise();
    
    // eslint-disable-next-line no-console
    console.debug("Chameleon fingerprint masks successfully injected into context.");
  } catch (err) {
    console.error("Chameleon: Failed to override properties", err);
  }
}

function injectCanvasNoise() {
  const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
  const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;

  CanvasRenderingContext2D.prototype.getImageData = function(x, y, w, h, settings) {
    // @ts-ignore
    const imageData = originalGetImageData.call(this, x, y, w, h, settings);
    if (imageData && imageData.data && imageData.data.length > 0) {
      imageData.data[0] = (imageData.data[0] + 1) % 256; 
    }
    return imageData;
  };

  HTMLCanvasElement.prototype.toDataURL = function(...args) {
    const duplicateCanvas = document.createElement("canvas");
    duplicateCanvas.width = this.width;
    duplicateCanvas.height = this.height;
    
    const ctx = duplicateCanvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(this, 0, 0);
      const imageData = originalGetImageData.call(ctx, 0, 0, duplicateCanvas.width, duplicateCanvas.height);
      if (imageData && imageData.data && imageData.data.length > 0) {
         imageData.data[0] = (imageData.data[0] + 1) % 256;
         ctx.putImageData(imageData, 0, 0);
      }
      // @ts-ignore
      return originalToDataURL.apply(duplicateCanvas, args);
    }
    // @ts-ignore
    return originalToDataURL.apply(this, args);
  };
}

function injectWebGLNoise(persona: Persona) {
  if (typeof WebGLRenderingContext === "undefined") return;

  const originalGetParameter = WebGLRenderingContext.prototype.getParameter;
  // @ts-ignore
  const getParameterOverride = function(parameter) {
    // UNMASKED_VENDOR_WEBGL = 37445 (0x9245)
    // UNMASKED_RENDERER_WEBGL = 37446 (0x9246)
    if (parameter === 37445) return persona.webglVendor || "Google Inc.";
    if (parameter === 37446) return persona.webglRenderer || "ANGLE (NVIDIA GeForce RTX 4090)";
    // @ts-ignore
    return originalGetParameter.call(this, parameter);
  };
  
  WebGLRenderingContext.prototype.getParameter = getParameterOverride;
  if (typeof WebGL2RenderingContext !== "undefined") {
    WebGL2RenderingContext.prototype.getParameter = getParameterOverride;
  }

  const originalReadPixels = WebGLRenderingContext.prototype.readPixels;
  // @ts-ignore
  const readPixelsOverride = function(...args) {
    // @ts-ignore
    originalReadPixels.apply(this, args);
    // WebGL readPixels puts result in the 7th argument `pixels` (index 6, an ArrayBufferView)
    const pixels = args[6];
    if (pixels && pixels.length > 0) {
      // Detonate WebGL hash by modifying a single pixel's R channel
      pixels[0] = (pixels[0] + 1) % 256;
    }
  };

  WebGLRenderingContext.prototype.readPixels = readPixelsOverride;
  if (typeof WebGL2RenderingContext !== "undefined") {
    WebGL2RenderingContext.prototype.readPixels = readPixelsOverride;
  }
}

function injectAudioNoise() {
  if (typeof AudioBuffer === "undefined") return;

  const originalGetChannelData = AudioBuffer.prototype.getChannelData;
  AudioBuffer.prototype.getChannelData = function(channel) {
    // @ts-ignore
    const data = originalGetChannelData.call(this, channel);
    if (data && data.length > 0) {
      // Cryptographically destroy Audio fingerprinting without audible volume change
      data[0] += 0.0000001;
    }
    return data;
  };
}

let isInitialized = false;

window.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CHAMELEON_PERSONA_PAYLOAD" && !isInitialized) {
    isInitialized = true;
    overrideProperties(event.data.payload as Persona);
  }
});
