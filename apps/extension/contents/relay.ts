import type { PlasmoCSConfig } from "plasmo";
import type { Persona } from "@chameleon/schemas";

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  run_at: "document_start",
  world: "ISOLATED"
};

// Immediately get the persona from storage and beam it into the MAIN world
chrome.storage.local.get("chameleon_persona").then((data) => {
  if (data.chameleon_persona) {
    window.postMessage({
      type: "CHAMELEON_PERSONA_PAYLOAD",
      payload: data.chameleon_persona
    }, "*");
  }
});
