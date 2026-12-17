// Wybór z okna cookies, zapisany w przeglądarce. Strona nie ma dziś opcjonalnych kategorii (analityki ani reklam),
// więc zapis służy tylko temu, żeby okno nie wracało. Po dodaniu kategorii podbij VERSION: okno zapyta od nowa.
const KEY = 'ps-consent'
const VERSION = 1

// try/catch: przy zablokowanej pamięci przeglądarki okno po prostu pokaże się ponownie.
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
    // bez zapisu
  }
}
