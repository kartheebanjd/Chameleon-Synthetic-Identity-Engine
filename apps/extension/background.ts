import type { Persona } from "@chameleon/schemas";

async function fetchPersona() {
  try {
    const res = await fetch("http://localhost:3000/api/generate");
    if (res.ok) {
      const persona: Persona = await res.json();
      await chrome.storage.local.set({ chameleon_persona: persona });
      console.log("Persona dynamically updated from server:", persona);
    }
  } catch (err) {
    console.warn("Failed to fetch dynamic persona, keeping existing or defaults.", err);
  }
}

chrome.runtime.onStartup.addListener(() => {
  fetchPersona();
});

chrome.runtime.onInstalled.addListener(() => {
  fetchPersona();
});

// Refresh periodically just in case
chrome.alarms.create("fetchPersonaAlarm", { periodInMinutes: 60 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "fetchPersonaAlarm") {
    fetchPersona();
  }
});
