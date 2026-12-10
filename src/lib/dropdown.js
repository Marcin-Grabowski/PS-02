// Dropdown nawigacji w czystym JS. Nasłuchy siedzą na `document`, więc działają niezależnie od tego,
// kiedy nagłówek pojawi się w DOM. Znaczniki: [data-dropdown] > button[aria-expanded] + panel z `hidden`.

const SELECTOR = '[data-dropdown]'
const CLOSE_DELAY = 150

let closeTimer

const trigger = (item) => item.querySelector(':scope > button')
const isOpen = (item) => trigger(item).getAttribute('aria-expanded') === 'true'
const all = () => document.querySelectorAll(SELECTOR)

function setOpen(item, open) {
  const button = trigger(item)
  button.setAttribute('aria-expanded', String(open))
  button.nextElementSibling.hidden = !open
}

function closeAll(except) {
  for (const item of all()) if (item !== except) setOpen(item, false)
}

// Klik w przycisk przełącza menu, klik poza menu je zamyka.
document.addEventListener('click', (event) => {
  const item = event.target.closest(SELECTOR)
  closeAll(item)
  if (!item || !trigger(item).contains(event.target)) return
  // Mysz otworzyła menu już najechaniem, więc klik (detail > 0, nie z klawiatury) go nie zamyka.
  const hovered = item.dataset.hover === 'true' && event.detail > 0
  setOpen(item, hovered || !isOpen(item))
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  for (const item of all()) {
    if (!isOpen(item)) continue
    if (item.contains(document.activeElement)) trigger(item).focus()
    setOpen(item, false)
  }
})

// Tab poza menu je zamyka. Bez relatedTarget nic nie robimy: Safari nie daje fokusu klikanym linkom
// i zamknięcie zjadłoby klik.
document.addEventListener('focusout', (event) => {
  const item = event.target.closest(SELECTOR)
  if (item && event.relatedTarget && !item.contains(event.relatedTarget)) setOpen(item, false)
})

// Najechanie działa tylko dla myszy; dotyk i klawiatura używają kliknięcia.
document.addEventListener('pointerover', (event) => {
  if (event.pointerType !== 'mouse') return
  const item = event.target.closest(SELECTOR)
  if (!item || item.contains(event.relatedTarget)) return
  clearTimeout(closeTimer)
  closeAll(item)
  item.dataset.hover = 'true'
  setOpen(item, true)
})

document.addEventListener('pointerout', (event) => {
  if (event.pointerType !== 'mouse') return
  const item = event.target.closest(SELECTOR)
  if (!item || item.contains(event.relatedTarget)) return
  item.dataset.hover = 'false'
  closeTimer = setTimeout(() => {
    // Fokus z klawiatury w środku: zamknięcie zgubiłoby go.
    if (!item.querySelector(':focus-visible')) setOpen(item, false)
  }, CLOSE_DELAY)
})
