import type { PlasmoCSConfig } from "plasmo";
import type { Persona } from "@chameleon/schemas";

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  run_at: "document_start",
  world: "MAIN"
};

const mockPersona: Persona = {
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  platform: "Win32",
  screenWidth: 3840,
  screenHeight: 2160,
  hardwareConcurrency: 16,
  deviceMemory: 32,
  enableCanvasNoise: true
};

function overrideProperties(persona: Persona) {
  try {
    // Override navigator.userAgent
    Object.defineProperty(navigator, "userAgent", {
      get: () => persona.userAgent,
      configurable: true,
      enumerable: true
    });

    // Override navigator.platform
    Object.defineProperty(navigator, "platform", {
      get: () => persona.platform,
      configurable: true,
      enumerable: true
    });

    // Override navigator.hardwareConcurrency 
    Object.defineProperty(navigator, "hardwareConcurrency", {
      get: () => persona.hardwareConcurrency,
      configurable: true,
      enumerable: true
    });

    // Override navigator.deviceMemory
    Object.defineProperty(navigator, "deviceMemory", {
      get: () => persona.deviceMemory,
      configurable: true,
      enumerable: true
    });

    // Override screen dimensions safely
    Object.defineProperty(screen, "width", {
      get: () => persona.screenWidth,
      configurable: true,
      enumerable: true
    });
    
    Object.defineProperty(screen, "height", {
      get: () => persona.screenHeight,
      configurable: true,
      enumerable: true
    });

    // Inject canvas poisoning if enabled
    if (persona.enableCanvasNoise) {
      injectCanvasNoise();
    }
    
  } catch (err) {
    console.error("Chameleon: Failed to override properties", err);
  }
}

function injectCanvasNoise() {
  const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
  const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;

  // This defeats tracking hashing algorithms because trackers sum up the RGB values
  // of all pixels in the canvas and hash them (e.g. using MurmurHash) to create a unique tracker ID. 
  // By systematically perturbing a single pixel by 1 RGB value, the resulting image visually  
  // looks identical to the human eye, but computes a vastly different cryptographic hash, 
  // masking the user's true device signature.
  
  CanvasRenderingContext2D.prototype.getImageData = function(x, y, w, h, settings) {
    // @ts-ignore - apply args robustly
    const imageData = originalGetImageData.call(this, x, y, w, h, settings);
    if (imageData && imageData.data && imageData.data.length > 0) {
      // Perturb the Red channel of the very first pixel
      imageData.data[0] = (imageData.data[0] + 1) % 256; 
    }
    return imageData;
  };

  HTMLCanvasElement.prototype.toDataURL = function(...args) {
    // To not corrupt the visible on-screen canvas, we clone it to an off-screen canvas,
    // apply the noise there, and serialize the off-screen canvas.
    const duplicateCanvas = document.createElement("canvas");
    duplicateCanvas.width = this.width;
    duplicateCanvas.height = this.height;
    
    const ctx = duplicateCanvas.getContext("2d");
    if (ctx) {
      // Draw the original canvas onto the duplicate
      ctx.drawImage(this, 0, 0);
      
      // Use original function to bypass the hook to avoid recursion, though our hook is actually above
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

// Execute chameleon routines
overrideProperties(mockPersona);
