# 🦎 Chameleon: Advanced Synthetic Identity Engine

Chameleon is a cutting-edge, monorepo-based browser fingerprint masking ecosystem. It consists of an intelligent **Next.js Control Dashboard** and a **Plasmo Browser Extension**. Together, they form a defensive apparatus that dynamically rotates cryptographic hardware and software signatures to defeat advanced tracking analytics, entirely undetected.

---

## ⚡ Core Capabilities

- **Deep Context Manipulation:** Safely intercepts and overrides `navigator` and `screen` architectures within the `MAIN` browser execution environment.
- **Dynamic Connection:** Seamlessly synchronizes identity footprints from the dashboard to the extension on-the-fly, obliterating static signatures.
- **WebGL Hardware Poisoning:** Actively shreds GPU array hashes by injecting microscopic noise patterns into `readPixels()` channels and spoofing parameters like `UNMASKED_RENDERER_WEBGL`.
- **Audio Context Distortion:** Destabilizes OfflineAudioContext tracking by marginally deviating offline rendering algorithms without disrupting audible acoustics.
- **Canvas Noise Injection:** Defeats classical `canvas` fingerprinting without visually altering rendered images on the DOM.
- **Bento Dark Mode Dashboard:** A stunning, premium control panel built on Next.js 14, Tailwind, and Shadcn UI.

---

## 🛠 Architecture

Chameleon leverages Turborepo to efficiently scale across modular boundaries:

```text
packages/
└── @chameleon/schemas  # Shared Zod definitions perfectly mirroring backend/frontend payload structures

apps/
├── dashboard/          # Next.js App Router providing Persona generation & Control Room
└── extension/          # Plasmo architecture for deep DOM injection and API overriding
```

---

## 🚀 Getting Started

### 1. Installation
Install core dependencies from the root directory across all workspaces:
```bash
npm install
```

### 2. Spinning up the Command Center
Trigger the Next.js control panel using Turborepo's pipeline:
```bash
npm run dev --filter=dashboard
```
Visit `http://localhost:3000` to access the Control Room and ensure your API endpoint (`/api/generate`) is active.

### 3. Deploying the Chameleon Mask
In a second terminal, build your Plasmo extension:
```bash
npm run dev --filter=extension
```
Load the unpacked extension directory (`apps/extension/build/chrome-mv3-dev`) directly into Chrome/Edge at `chrome://extensions/`.

---

## 🛡️ Evasion Testing

Once running, navigate to advanced tracking aggregators to verify successful synthetic shielding:
- [Cover Your Tracks (EFF)](https://coveryourtracks.eff.org/)
- [AmIUnique](https://amiunique.org/)

If the extension is loaded successfully, your fingerprints will randomize gracefully across sessions.

---

*Disclaimer: Chameleon is built for educational, conceptual, and advanced privacy-masking research. This software assumes no responsibility for evasion consequences against strict enterprise telemetry parameters.*
