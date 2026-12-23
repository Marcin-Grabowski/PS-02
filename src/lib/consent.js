// The choice from the cookie dialog, stored in the browser. The site has no optional categories today (no analytics or
// ads), so storing it only keeps the dialog from coming back. After adding a category, bump VERSION: the dialog will
// ask again.
const KEY = 'ps-consent'
const VERSION = 1

// try/catch: with browser storage blocked, the dialog simply shows again.
export function hasConsent() {
  try {
    return JSON.parse(localStorage.getItem(KEY))?.version === VERSION
  } catch {
    return false
  }
}

export function saveConsent(decision) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, decision, date: new Date().toISOString() }))
  } catch {
    // not saved
  }
}
