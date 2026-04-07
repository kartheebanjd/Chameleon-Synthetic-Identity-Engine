import { NextResponse } from 'next/server';
import { PersonaSchema } from '@chameleon/schemas';

const PROFILES = [
  {
    type: "windows",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    platform: "Win32",
    screenOptions: [[1920, 1080], [2560, 1440], [3840, 2160]],
    webglVendor: "Google Inc. (NVIDIA)",
    webglRenderer: "ANGLE (NVIDIA, NVIDIA GeForce RTX 3080 Direct3D11 vs_5_0 ps_5_0, D3D11)"
  },
  {
    type: "mac",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    platform: "MacIntel",
    screenOptions: [[1440, 900], [2560, 1600], [1536, 960]],
    webglVendor: "Apple",
    webglRenderer: "Apple M2"
  },
  {
    type: "mobile_ios",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
    platform: "iPhone",
    screenOptions: [[390, 844], [430, 932], [375, 812]],
    webglVendor: "Apple Inc.",
    webglRenderer: "Apple GPU"
  },
  {
    type: "mobile_android",
    userAgent: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36",
    platform: "Linux armv81",
    screenOptions: [[412, 915], [360, 800]],
    webglVendor: "Qualcomm",
    webglRenderer: "Adreno (TM) 730"
  }
];

export async function GET() {
  const profile = PROFILES[Math.floor(Math.random() * PROFILES.length)];
  const resolution = profile.screenOptions[Math.floor(Math.random() * profile.screenOptions.length)];
  
  const rawPersona = {
    userAgent: profile.userAgent,
    platform: profile.platform,
    screenWidth: resolution[0],
    screenHeight: resolution[1],
    hardwareConcurrency: [4, 8, 12, 16][Math.floor(Math.random() * 4)],
    deviceMemory: [4, 8, 16, 32][Math.floor(Math.random() * 4)],
    enableCanvasNoise: Math.random() > 0.5,
    enableWebGLNoise: true,
    enableAudioNoise: true,
    webglVendor: profile.webglVendor,
    webglRenderer: profile.webglRenderer
  };

  try {
    const validPersona = PersonaSchema.parse(rawPersona);
    return NextResponse.json(validPersona);
  } catch (error) {
    return NextResponse.json({ error: "Invalid persona generation", details: error }, { status: 500 });
  }
}
