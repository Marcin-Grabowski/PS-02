import placeholder from '@/assets/blog/placeholder-dark.svg'
import { normalizePath } from '@/site/routes.js'

// Artykuły bloga: treść przeniesiona dosłownie ze starego serwisu (publishingschool.pl), bez miękkich łączników
// z kopiowania i ze śródtytułami jako h2 (w źródle były od razu h3). Nowy wpis to nowy obiekt tej postaci:
// - `slug`: adres /blog/<slug>; `description`: opis do wyszukiwarki i zajawka na liście;
// - `category`: dział (SHORT_COURSE_CATEGORIES); `date`: RRRR-MM-DD; `readMinutes`: czas czytania;
// - `image` i `imageAlt`: okładka (`imageAlt` pusty, gdy zdjęcie jest ozdobą);
// - `intro`: akapity pod tytułem; `sections`: { title, paragraphs }; `course`: slug kursu rocznego, do którego prowadzi
//   zakończenie, a `cta` to jego nagłówek i dalszy ciąg zdania „Poznaj nasz kurs <nazwa> i …” (nazwa i link dochodzą z danych kursu).
// TYMCZASOWE: okładka to ciemne pole zastępcze do czasu zdjęć z banku, a autor to nazwa robocza.
export const BLOG_ARTICLES = [
  {
    slug: 'projektowanie-opakowan-dlaczego-wyglad-produktu-ma-znaczenie',
    title: 'Projektowanie opakowań – dlaczego wygląd produktu ma znaczenie?',
    description: 'Dlaczego wygląd opakowania ma znaczenie? Poznaj podstawy projektowania opakowań, rolę grafiki, kolorów i typografii w budowaniu marki.',
    category: 'dtp-i-druk',
    author: 'Bolesław Chrobry',
    date: '2026-11-26',
    readMinutes: 4,
    image: placeholder,
    imageAlt: '',
    intro: [
      'Czy zdarzyło Ci się kiedyś kupić produkt tylko dlatego, że przyciągnął Cię jego wygląd? Ładna etykieta, ciekawa kolorystyka albo oryginalne pudełko potrafią skutecznie zwrócić uwagę, nawet jeśli wcześniej nie znaliśmy danej marki. To właśnie siła dobrego projektu opakowania.',
      'W dzisiejszych czasach, kiedy na sklepowych półkach i w internecie mamy ogromny wybór produktów, opakowanie pełni znacznie więcej funkcji niż tylko ochronną. Jest wizytówką marki, elementem reklamy i często pierwszym kontaktem klienta z produktem.',
    ],
    sections: [
      {
        title: 'Opakowanie, które przyciąga uwagę',
        paragraphs: [
          'Wyobraź sobie półkę pełną podobnych produktów. Co sprawia, że sięgasz akurat po jeden z nich? Często decydują detale: interesująca grafika, dobrze dobrane kolory, czytelna typografia czy charakterystyczne logo.',
          'Profesjonalne projektowanie opakowań polega na umiejętnym połączeniu tych elementów. Projekt powinien być atrakcyjny wizualnie, ale jednocześnie czytelny i dopasowany do charakteru produktu oraz jego odbiorców.',
          'Inaczej zaprojektujemy opakowanie naturalnych kosmetyków, inaczej pudełko lokalnych słodyczy, a jeszcze inaczej etykietę rzemieślniczego piwa. Każdy produkt ma swoją historię, którą warto opowiedzieć za pomocą grafiki.',
        ],
      },
      {
        title: 'Nie tylko wygląd, czyli funkcjonalność ma znaczenie',
        paragraphs: [
          'Dobry design to nie wszystko. Opakowanie musi być również praktyczne. Powinno chronić zawartość, być wygodne w użytkowaniu i umożliwiać łatwe odnalezienie najważniejszych informacji.',
          'Coraz większą uwagę zwraca się także na kwestie ekologiczne. Ograniczanie zbędnych materiałów, prostsze konstrukcje i rozwiązania ułatwiające recykling stają się ważnym elementem projektowania. Nie oznacza to jednak, że ekologiczne opakowanie musi być nudne. Papier, tektura czy naturalne faktury mogą stanowić świetną bazę dla naprawdę ciekawych projektów.',
        ],
      },
      {
        title: 'Małe marki też potrzebują dobrego designu',
        paragraphs: [
          'Warto pamiętać, że profesjonalne opakowania nie są zarezerwowane wyłącznie dla dużych producentów. Na polskim rynku działa mnóstwo małych firm, lokalnych manufaktur i producentów, którzy sprzedają własne kosmetyki, żywność, świece czy rękodzieło.',
          'Dla takich marek atrakcyjna identyfikacja wizualna może być sposobem na wyróżnienie się na tle konkurencji i zbudowanie rozpoznawalności. Spójne etykiety, estetyczne pudełka i przemyślana kolorystyka pomagają stworzyć wizerunek marki, który klienci zapamiętają.',
        ],
      },
      {
        title: 'Czy warto uczyć się projektowania opakowań?',
        paragraphs: [
          'Zdecydowanie tak! Projektowanie opakowań to ciekawa dziedzina grafiki komputerowej, która łączy kreatywność z praktycznym zastosowaniem. Przydaje się znajomość programów takich jak Adobe Illustrator czy Photoshop, ale równie ważne są podstawy kompozycji, typografii, kolorystyki i przygotowania projektów do druku.',
          'Jeśli interesujesz się grafiką komputerową i chcesz tworzyć projekty, które mają realne zastosowanie w biznesie, warto poznać również tę dziedzinę.',
          'Bo dobre opakowanie to coś więcej niż ładna grafika. To pierwszy krok do tego, żeby produkt został zauważony, zapamiętany i wybrany przez klienta.',
        ],
      },
    ],
    course: 'grafika-dtp',
    cta: {
      title: 'Chcesz tworzyć atrakcyjne i profesjonalne projekty opakowań?',
      text: 'zdobądź praktyczne umiejętności, które pozwolą Ci przekuć kreatywne pomysły w gotowe projekty!',
    },
  },
]

export const getBlogArticle = (slug) => BLOG_ARTICLES.find((article) => article.slug === slug)

/** Artykuł dla adresu /blog/<slug> albo undefined (lista bloga i zaślepka „w budowie” to inne strony). */
export function findBlogArticle(pathname) {
  const [, root, slug] = normalizePath(pathname).split('/')
  return root === 'blog' ? getBlogArticle(slug) : undefined
}
