# Publishing School (PS-02)

Serwis szkoły grafiki komputerowej Publishing School: strona główna, kursy roczne i krótkie, rekrutacja,
dofinansowanie, oferta dla firm, kadra, prace absolwentów, blog i kontakt. Wersja beta, wdrażana na Vercelu z gałęzi `main`.

Stan prac i lista rzeczy do zrobienia: [docs/zakres-prac.md](docs/zakres-prac.md).

## Stack

React 19, Vite, Tailwind CSS 4, komponenty w stylu shadcn na Base UI, ikony jako lokalne SVG (`src/assets/icons`).
Bez routera: adres z `window.location` wybiera stronę w `src/App.jsx`.

## Polecenia

```bash
npm install
npm run dev      # serwer deweloperski
npm run build    # build produkcyjny do dist/
npm run serve    # podgląd buildu z SSR (po npm run build)
npm run lint     # oxlint
npm run sync:routes  # vercel.json z adresów w routes.js
```

## Struktura `src/`

| Folder | Zawartość |
|---|---|
| `App.jsx` | powłoka strony (nagłówek, `main`, stopka) i wybór podstrony po adresie |
| `site/` | podstrony (`Home.jsx`, `About.jsx`, ...), dane kursów i bloga (`*.js`), adresy w `routes.js` |
| `site/sections/` | sekcje współdzielone przez wiele stron, pogrupowane wg typu: `hero`, `content`, `offer`, `proof`, `contact`, `layout` |
| `site/course/`, `site/short-course/` | wszystko, co należy tylko do strony kursu rocznego albo krótkiego: bloki strony i ich sekcje (hero, FAQ, cena, kontakt...) |
| `components/ui/` | komponenty Design Systemu (przyciski, karty, pola formularza, nawigacja) |
| `components/cookie/` | baner zgód i ustawienia cookies |
| `hooks/`, `lib/` | hooki (tytuł i meta strony, twarde spacje) i funkcje pomocnicze |
| `styles/tokens.css` | tokeny Design Systemu z Figmy; `index.css` importuje je razem z Tailwindem |

## Dodawanie podstrony

Stała `*_PATH` w `src/site/routes.js` i wpis w `STATIC_PAGES` w `src/App.jsx`. Potem `npm run sync:routes`
przepisuje reguły w `vercel.json`; `npm run build` kończy się błędem, gdy plik jest nieaktualny.

## Beta

`index.html` zawiera `noindex, nofollow`. Trzeba go usunąć przy wydaniu produkcyjnym.
