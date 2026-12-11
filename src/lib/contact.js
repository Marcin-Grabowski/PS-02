// Dane kontaktowe szkoły w jednym miejscu (stopka, cennik, CTA i formularz). Telefon i e-mail w treści
// zawsze jako linki tel: i mailto:, np. przez ContactLink.
export const SEKRETARIAT_EMAIL = 'sekretariat@publishingschool.pl'
export const EMAIL = SEKRETARIAT_EMAIL
export const DIRECTOR_EMAIL = 'krystyna@publishingschool.pl'
export const ADDRESS = 'ul. Kosynierów 15B, II piętro, 31-572 Kraków'
export const PHONE_HOURS = 'Codziennie 9:00–20:00'
// Wyszukiwanie adresu w Mapach Google (oficjalny format linku, bez klucza API i bez osadzania).
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kosynierów 15B, 31-572 Kraków')}`
export const SECRETARIAT_HOURS = 'Sekretariat: pon–pt, 12:30–18:30'

export const PHONES = [
  { label: '+48 504 068 626', href: 'tel:+48504068626' },
  { label: '+48 12 411 65 66', href: 'tel:+48124116566' },
]
