import { z } from "zod";

export const PersonaSchema = z.object({
  userAgent: z.string().describe("The spoofed user agent string."),
  platform: z.string().describe("The spoofed platform/OS string (e.g., 'MacIntel', 'Win32')."),
  screenWidth: z.number().int().positive().describe("The spoofed screen width in pixels."),
  screenHeight: z.number().int().positive().describe("The spoofed screen height in pixels."),
  hardwareConcurrency: z.number().int().positive().describe("The spoofed number of logical processors."),
  deviceMemory: z.number().positive().describe("The spoofed device memory in gigabytes."),
  enableCanvasNoise: z.boolean().describe("Whether canvas fingerprinting noise should be injected."),
  enableWebGLNoise: z.boolean().describe("Whether WebGL fingerprinting noise and spoofing should be injected."),
  enableAudioNoise: z.boolean().describe("Whether AudioContext fingerprinting noise should be injected."),
  webglVendor: z.string().describe("Spoofed WebGL vendor (e.g. 'Apple', 'Google Inc.')."),
  webglRenderer: z.string().describe("Spoofed WebGL renderer (e.g. 'Apple M2', 'ANGLE (Intel, Intel(R) UHD Graphics...)').")
});

export type Persona = z.infer<typeof PersonaSchema>;
