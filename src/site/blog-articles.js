import coverPackaging from '@/assets/blog/cover-packaging.jpg'
import coverAiHands from '@/assets/blog/cover-ai-hands.jpg'
import coverWeb2d3d from '@/assets/blog/cover-web-2d-3d.jpg'
import coverHabits from '@/assets/blog/cover-habits-wireframe.jpg'
import coverFuture3d from '@/assets/blog/cover-future-3d.jpg'
import coverPortfolio from '@/assets/blog/cover-portfolio.jpg'
import { getShortCoursePage } from '@/site/short-course-pages.js'
import { blogPostPath, normalizePath, shortCoursePath } from '@/site/routes.js'

// Blog articles: content moved verbatim from the old site (publishingschool.pl), without soft hyphens left from
// copying and with subheadings as h2 (h3 in the source). The first subheading repeating the post title is skipped. A
// new post is a new object of this shape:
// - `slug`: the URL /blog/<slug>; `description`: search engine description and list excerpt;
// - `category`: department (SHORT_COURSE_CATEGORIES); `date`: YYYY-MM-DD; `readMinutes`: reading time;
// - `image` and `imageAlt`: cover (`imageAlt` empty when the image is decorative);
// - `intro`: paragraphs below the image; `sections`: { title, paragraphs }, where an item of `paragraphs` is a
//   paragraph (string) or a bullet list { list: [strings] }; `tags` (optional): strings in the bar below the text;
//   `course`: slug of the annual course the ending links to, optional `cta` is the heading and the rest of the
//   sentence "Poznaj nasz kurs <name> i …"; without `cta` the ending shows the course name and description from the
//   course data (long-courses.js);
// - `related`: slugs of other articles and optional `shortCourses`: slugs from short-course-pages.js, both listed
//   under "Czytaj także" below the text.
// Covers: photos from Unsplash (Unsplash license), sources: packaging = unsplash:xudcDDtjY2c, ai-hands =
// unsplash:FHgWFzDDAOs, web-2d-3d = unsplash:xihqiK6rD9k, habits-wireframe = unsplash:v9FQR4tbIq8, future-3d =
// unsplash:d2w-_1LJioQ, portfolio = unsplash:g-pKprPg5yw.
// TEMPORARY: the author is a working name.
export const BLOG_ARTICLES = [
  {
    slug: 'projektowanie-opakowan-dlaczego-wyglad-produktu-ma-znaczenie',
    related: [
      'jak-zbudowac-swoje-pierwsze-portfolio-graficzne',
      'male-nawyki-ktore-realnie-poprawiaja-jakosc-projektow-graficznych',
    ],
    shortCourses: ['techniki-drukowania', 'zarzadzanie-barwa'],
    title: 'Projektowanie opakowań – dlaczego wygląd produktu ma znaczenie?',
    description: 'Dlaczego wygląd opakowania ma znaczenie? Poznaj podstawy projektowania opakowań, rolę grafiki, kolorów i typografii w budowaniu marki.',
    category: 'dtp-i-druk',
    author: 'Bolesław Chrobry',
    date: '2026-11-26',
    readMinutes: 4,
    image: coverPackaging,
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
  {
    slug: 'dlaczego-ai-czasami-rysuje-nam-szesc-palcow',
    related: [
      'grafika-2d-3d-i-projektowanie-stron-www-to-nadal-umiejetnosci-z-przyszloscia',
      'male-nawyki-ktore-realnie-poprawiaja-jakosc-projektow-graficznych',
    ],
    title: 'Dlaczego AI czasami rysuje nam sześć palców?',
    description: 'Sztuczna inteligencja potrafi dziś tworzyć naprawdę imponujące obrazy.',
    category: 'grafika-i-marketing',
    author: 'Bolesław Chrobry',
    date: '2026-11-21',
    readMinutes: 3,
    image: coverAiHands,
    imageAlt: '',
    intro: [
      'Sztuczna inteligencja potrafi dziś tworzyć naprawdę imponujące obrazy. Realistyczne portrety, fantastyczne krajobrazy czy grafiki przypominające profesjonalne sesje zdjęciowe. Jeszcze kilka lat temu takie efekty wymagały sporo pracy grafika. A dziś? Wystarczy odpowiednio sformułowany prompt i kilkanaście sekund oczekiwania.',
      'Ale jest jeden problem. Czasami wystarczy przyjrzeć się grafice nieco dokładniej, żeby zauważyć coś… dziwnego. Sześć palców u dłoni, ucho w nieodpowiednim miejscu, okulary, które zlewają się z twarzą, albo napis przypominający alfabet z innej planety. Skąd biorą się takie wpadki?',
    ],
    sections: [
      {
        title: 'AI nie rysuje tak, jak człowiek',
        paragraphs: [
          'Choć efekty pracy sztucznej inteligencji mogą wyglądać jak dzieło artysty, mechanizm ich powstawania jest zupełnie inny.',
          'Generatory obrazów, takie jak Midjourney czy DALL·E, uczą się na ogromnych zbiorach zdjęć i grafik. Analizują wzorce, kształty, kolory i zależności między poszczególnymi elementami obrazu.',
          'Nie wiedzą jednak, jak naprawdę wygląda ludzka dłoń. Potrafią odtworzyć jej typowy wygląd na podstawie poznanych przykładów, ale nie rozumieją anatomii tak jak człowiek. Właśnie dlatego czasami pojawiają się dodatkowe palce, nienaturalnie wygięte kończyny czy dziwne proporcje.',
        ],
      },
      {
        title: 'Najczęstsze wpadki generatorów AI',
        paragraphs: [
          'Co najczęściej zdradza, że mamy do czynienia z obrazem wygenerowanym przez sztuczną inteligencję?',
          {
            list: [
              'Dłonie i palce – klasyka gatunku. Zbyt wiele palców, dziwne paznokcie lub nienaturalny układ dłoni.',
              'Teksty i napisy – AI potrafi stworzyć atrakcyjne wizualnie litery, ale często nie są one poprawnymi słowami.',
              'Oczy i twarze – asymetria, nienaturalne spojrzenie czy drobne różnice między obiema stronami twarzy.',
              'Perspektywa i geometria – schody prowadzące donikąd, krzywe okna czy przedmioty, które fizycznie nie powinny istnieć.',
            ],
          },
        ],
      },
      {
        title: 'Czy te błędy to już przeszłość?',
        paragraphs: [
          'Niektóre problemy udało się znacząco ograniczyć. Nowoczesne modele AI coraz lepiej radzą sobie z anatomią, detalami i realizmem. Nie oznacza to jednak, że można im bezgranicznie ufać.',
          'Dlatego w pracy grafika AI najlepiej traktować jako narzędzie wspierające kreatywność, a nie zastępstwo dla ludzkiego oka. Wygenerowany obraz warto dokładnie sprawdzić, poprawić i dopracować przed publikacją.',
        ],
      },
      {
        title: 'AI potrafi zaskoczyć. Czasami nie tak, jakbyśmy chcieli!',
        paragraphs: [
          'Mimo swoich niedoskonałości generatory obrazów otwierają przed projektantami ogromne możliwości. Pozwalają szybko testować pomysły, eksperymentować ze stylem i tworzyć rzeczy, które wcześniej wymagałyby wielu godzin pracy.',
          'A sześć palców? Cóż, to dobry powód, żeby przed publikacją jeszcze raz przyjrzeć się grafice. Bo nawet najlepsza sztuczna inteligencja czasami potrzebuje ludzkiej kontroli jakości!',
        ],
      },
    ],
    course: 'graphic-designer',
  },
  {
    slug: 'grafika-2d-3d-i-projektowanie-stron-www-to-nadal-umiejetnosci-z-przyszloscia',
    related: [
      'przyszlosc-grafiki-3d-dokad-zmierzamy',
      'dlaczego-ai-czasami-rysuje-nam-szesc-palcow',
    ],
    shortCourses: ['blender-3d-od-podstaw'],
    title: 'Grafika 2D, 3D i projektowanie stron www to nadal umiejętności z przyszłością',
    description: 'Czy rozwój AI oznacza koniec pracy grafików i web designerów? Sprawdź, dlaczego warto uczyć się grafiki 2D, 3D i projektowania stron WWW',
    category: 'web-i-ux',
    author: 'Bolesław Chrobry',
    date: '2026-11-19',
    readMinutes: 4,
    image: coverWeb2d3d,
    imageAlt: '',
    intro: [
      'Sztuczna inteligencja coraz śmielej wkracza do świata kreatywnego. Potrafi generować obrazy, tworzyć grafiki, przygotowywać projekty stron internetowych, a nawet pisać fragmenty kodu. Nic więc dziwnego, że wiele osób zadaje sobie pytanie: czy w czasach AI warto jeszcze uczyć się grafiki komputerowej 2D i 3D oraz projektowania stron?',
      'Zdecydowanie tak! Co więcej, znajomość tych umiejętności może być dziś jeszcze większym atutem niż kilka lat temu. Dlaczego?',
    ],
    sections: [
      {
        title: 'AI jest narzędziem, a nie zastępstwem kreatywności',
        paragraphs: [
          'Nie da się ukryć, że narzędzia AI znacznie przyspieszają pracę grafików i projektantów. Pozwalają generować pomysły, tworzyć wstępne koncepcje, usuwać niedoskonałości czy automatyzować powtarzalne zadania. Jednak sama technologia nie zastąpi wiedzy, wyczucia estetyki i umiejętności podejmowania świadomych decyzji projektowych.',
          'Dobry projekt graficzny to nie tylko ładny obrazek. To przemyślana kompozycja, odpowiednia kolorystyka, typografia i dopasowanie przekazu do odbiorcy. Żeby ocenić, czy wygenerowany przez AI projekt rzeczywiście spełnia swoje zadanie, trzeba rozumieć podstawy projektowania.',
        ],
      },
      {
        title: 'Grafika 2D i 3D – umiejętności, które otwierają wiele drzwi',
        paragraphs: [
          'Nauka grafiki komputerowej 2D pozwala tworzyć między innymi identyfikacje wizualne, materiały reklamowe, ilustracje, grafiki do mediów społecznościowych czy projekty opakowań. To umiejętności przydatne zarówno w pracy na etacie, jak i podczas realizowania własnych projektów lub zleceń dla klientów.',
          'Z kolei grafika 3D daje jeszcze więcej możliwości. Modelowanie, wizualizacje produktów, animacje, projektowanie elementów do gier czy prezentacje architektoniczne to tylko niektóre obszary, w których liczą się kompetencje specjalistów.',
          'AI może pomóc w tworzeniu takich materiałów, ale nadal potrzebny jest ktoś, kto potrafi nadać im odpowiednią formę, dopracować szczegóły i dostosować efekt do konkretnych wymagań.',
        ],
      },
      {
        title: 'Projektowanie stron www nadal ma przyszłość',
        paragraphs: [
          'Internet nie zwalnia tempa, a firmy wciąż potrzebują nowoczesnych, funkcjonalnych i estetycznych stron internetowych. Kreatory AI potrafią wygenerować prostą witrynę w kilka minut, ale profesjonalne projektowanie stron wymaga znacznie więcej.',
          'Liczy się nie tylko wygląd, ale również UX i UI, responsywność, dostępność, szybkość działania, struktura treści oraz optymalizacja SEO. Strona ma przede wszystkim realizować określony cel: przyciągać klientów, sprzedawać produkty lub budować wizerunek marki.',
          'Osoba, która zna zasady projektowania stron internetowych i potrafi korzystać z AI, ma więc sporą przewagę.',
        ],
      },
      {
        title: 'Połącz kreatywność z technologią',
        paragraphs: [
          'Największą wartością nie jest dziś konkurowanie ze sztuczną inteligencją, ale umiejętne wykorzystywanie jej możliwości. Znajomość grafiki 2D, grafiki 3D i projektowania stron internetowych w połączeniu z narzędziami AI pozwala pracować szybciej, eksperymentować i realizować bardziej ambitne pomysły.',
          'Warto się uczyć, bo technologia się zmienia, ale potrzeba dobrego projektowania, kreatywności i ludzkiego podejścia pozostaje. AI może być świetnym pomocnikiem, jednak to człowiek nadaje projektom kierunek, sens i charakter.',
        ],
      },
    ],
    course: 'web-designer-ui-ux',
  },
  {
    slug: 'male-nawyki-ktore-realnie-poprawiaja-jakosc-projektow-graficznych',
    related: [
      'jak-zbudowac-swoje-pierwsze-portfolio-graficzne',
      'dlaczego-ai-czasami-rysuje-nam-szesc-palcow',
    ],
    title: 'Małe nawyki, które realnie poprawiają jakość projektów graficznych',
    description: 'W pracy nad projektami graficznymi bardzo łatwo uwierzyć, że kluczem do lepszych efektów są kolejne narzędzia, nowe funkcje albo „ten jeden” tutorial, który wszystko odmieni.',
    category: 'grafika-i-marketing',
    author: 'Bolesław Chrobry',
    date: '2026-01-13',
    readMinutes: 5,
    image: coverHabits,
    imageAlt: '',
    intro: [
      'W pracy nad projektami graficznymi bardzo łatwo uwierzyć, że kluczem do lepszych efektów są kolejne narzędzia, nowe funkcje albo „ten jeden” tutorial, który wszystko odmieni. W rzeczywistości największą różnicę robią drobne, codzienne nawyki, które często wydają się zbyt mało spektakularne, by zwracać na nie uwagę. A jednak to one decydują o tym, czy projekt jest tylko poprawny, czy naprawdę przemyślany.',
      'Poniżej znajdziesz zestaw takich nawyków. Wszystkie są proste, ale wymagają jednego: konsekwencji.',
    ],
    sections: [
      {
        title: '1. Zaczynanie projektu poza komputerem',
        paragraphs: [
          'Większość problemów projektowych bierze się z pośpiechu. Często otwieramy program, wybieramy format i od razu zaczynamy „coś układać”, licząc, że sens pojawi się po drodze. A niestety nie zawsze się pojawia.',
          'Dlatego wyrobienie nawyku krótkiego etapu pracy bez ekranu zmienia więcej, niż się wydaje. Wystarczy kartka papieru, notatnik w telefonie, luźne szkice – to moment, w którym:',
          {
            list: [
              'porządkujesz myśli',
              'odsiewasz pierwsze, oczywiste pomysły',
              'zaczynasz myśleć o komunikacie, a nie o efektach',
            ],
          },
          'Nie chodzi o piękne rysunki. Przede wszystkim kluczowe jest to, żeby projekt miał kierunek, zanim zacznie mieć formę.',
        ],
      },
      {
        title: '2. Jedno pytanie przed każdą decyzją wizualną',
        paragraphs: [
          'Ten nawyk jest prosty, ale bywa niewygodny. Za każdym razem, gdy dodajesz element do projektu, zadaj sobie pytanie:',
          '„Po co on tu jest?”',
          'To pytanie szybko obnaża przypadkowość. A dotyczy wszystkiego:',
          {
            list: [
              'koloru tła',
              'grubości linii',
              'ilustracji',
              'ozdobników',
            ],
          },
          'Jeśli nie potrafisz uzasadnić wyboru funkcją lub komunikatem, bardzo możliwe, że element jest zbędny. Projekty, w których każda decyzja ma sens, są spokojniejsze, czytelniejsze i po prostu dojrzalsze.',
        ],
      },
      {
        title: '3. Ograniczanie wyborów zamiast ich mnożenia',
        paragraphs: [
          'Na początku nauki grafiki łatwo wpaść w zachwyt nad możliwościami. Przecież mamy tysiące fontów, palet, stylów i efektów. A wszystkie kuszą, żeby użyć ich naraz. Jednak problem w tym, że nadmiar prawie zawsze obniża jakość.',
          'Dlatego dobrym nawykiem jest świadome nakładanie sobie ograniczeń:',
          {
            list: [
              'maksymalnie dwa kroje pisma',
              'jasno określona paleta kolorów',
              'powtarzalne zasady kompozycji',
            ],
          },
          'Paradoksalnie to właśnie ograniczenia wymuszają lepsze decyzje. Zamiast zastanawiać się co jeszcze dodać, zaczynasz myśleć co naprawdę jest potrzebne.',
        ],
      },
      {
        title: '4. Przerwa przed uznaniem projektu za „gotowy”',
        paragraphs: [
          'Jednym z największych wrogów jakości jest zmęczenie. W efekcie dłuższej, nieprzerwanej pracy nad projektem przestajemy widzieć błędy, nierówności i brak hierarchii. Wszystko zaczyna wyglądać „w porządku”.',
          'Krótka przerwa – czasem 10 minut, czasem kilka godzin – potrafi zdziałać cuda. Po powrocie nagle widać:',
          {
            list: [
              'zbyt mało czytelne kontrasty',
              'źle rozłożone akcenty',
              'elementy, które przyciągają uwagę bez powodu',
            ],
          },
          'To szczególnie ważne przy pracy w programach takich jak Adobe Photoshop czy Adobe Illustrator, gdzie łatwo skupić się na detalach i stracić z oczu całość.',
        ],
      },
      {
        title: '5. Zapisywanie uwag do własnych projektów',
        paragraphs: [
          'Po zakończeniu projektu zwykle czujemy ulgę i chcemy jak najszybciej przejść dalej. A szkoda, bo właśnie wtedy warto zatrzymać się na chwilę.',
          'Dobrym nawykiem jest krótkie podsumowanie:',
          {
            list: [
              'co w tym projekcie zadziałało',
              'gdzie utknąłem / utknęłam',
              'co następnym razem zrobię inaczej',
            ],
          },
          'To nie musi być rozbudowana analiza. Kilka zdań wystarczy, żeby kolejne projekty powstawały szybciej i bardziej świadomie. Z czasem zaczynasz zauważać powtarzające się schematy – zarówno mocne strony, jak i błędy.',
        ],
      },
      {
        title: '6. Regularne oglądanie cudzych projektów – aktywnie, nie biernie',
        paragraphs: [
          'Inspiracja to nie to samo co scrollowanie. Bierne przeglądanie ładnych rzeczy rzadko przekłada się na rozwój. Dużo więcej daje aktywne oglądanie.',
          'Warto wyrobić nawyk zadawania sobie pytań:',
          {
            list: [
              'jak prowadzona jest hierarchia informacji?',
              'co przyciąga wzrok jako pierwsze?',
              'dlaczego ten projekt działa, mimo że jest prosty?',
            ],
          },
          'Taka analiza uczy myślenia projektowego i pomaga budować własny warsztat bez kopiowania cudzych rozwiązań.',
        ],
      },
      {
        title: '7. Porządek w plikach to porządek w głowie',
        paragraphs: [
          'Chaos w plikach zwykle idzie w parze z chaosem decyzyjnym. Nienazwane warstwy, przypadkowe wersje i pliki „final_v3_poprawione2” szybko odbierają radość z pracy.',
          'Nawyk dbania o:',
          {
            list: [
              'logiczne nazwy warstw',
              'grupowanie elementów',
              'czytelną strukturę plików',
            ],
          },
          'sprawia, że projektowanie staje się spokojniejsze. Mniej energii tracisz na szukanie i poprawki, więcej zostaje na myślenie i jakość.',
          'Dobre projekty rzadko powstają dzięki jednemu genialnemu pomysłowi. Znacznie częściej są efektem małych, powtarzalnych decyzji, które z czasem zaczynają działać automatycznie. Jeśli na początku roku chcesz coś zmienić w swojej pracy z grafiką, nie planuj rewolucji. Wybierz jeden lub dwa nawyki i daj im czas.',
          'To właśnie one robią największą różnicę.',
        ],
      },
    ],
    course: 'graphic-designer',
  },
  {
    slug: 'przyszlosc-grafiki-3d-dokad-zmierzamy',
    related: [
      'grafika-2d-3d-i-projektowanie-stron-www-to-nadal-umiejetnosci-z-przyszloscia',
      'dlaczego-ai-czasami-rysuje-nam-szesc-palcow',
    ],
    shortCourses: ['blender-3d-od-podstaw'],
    title: 'Przyszłość grafiki 3D – dokąd zmierzamy?',
    description: 'Przyszłość grafiki 3D nie tylko zmienia to, jak postrzegamy świat wirtualny, ale również to, jak funkcjonujemy w świecie rzeczywistym',
    category: 'grafika-3d',
    author: 'Bolesław Chrobry',
    date: '2025-07-18',
    readMinutes: 5,
    image: coverFuture3d,
    imageAlt: '',
    intro: [
      'Grafika 3D od lat fascynuje zarówno twórców, jak i odbiorców treści cyfrowych. Od prostych modeli w grach z lat 90., przez realistyczne animacje w kinie, aż po zastosowania w medycynie i inżynierii. Jej rozwój był dynamiczny i nieprzewidywalny. Dziś jednak jesteśmy na progu kolejnej rewolucji. Przyszłość grafiki 3D nie tylko zmienia to, jak postrzegamy świat wirtualny, ale również to, jak funkcjonujemy w świecie rzeczywistym.',
    ],
    sections: [
      {
        title: 'Fotorealizm i hiperrealizm – granica między światem wirtualnym a rzeczywistością',
        paragraphs: [
          'Jednym z głównych kierunków rozwoju grafiki 3D jest dążenie do całkowitego fotorealizmu. Już dziś trudno odróżnić niektóre rendery od rzeczywistych fotografii. Ale to dopiero początek. Dzięki coraz mocniejszym kartom graficznym, technologiom takim jak ray tracing oraz coraz bardziej zaawansowanym algorytmom oświetlenia i cieniowania, możliwe staje się tworzenie obrazów tak realistycznych, że nawet profesjonalne oko może się pomylić.',
          'W przyszłości spodziewać się można jeszcze większego nacisku na hiperrealizm. Przekroczenie granic „czystej” rzeczywistości i tworzenie wizualizacji piękniejszych niż to, co dostrzega ludzkie oko. Może to znaleźć zastosowanie nie tylko w grach i filmach. Będzie przydatne również w architekturze, projektowaniu wnętrz czy wirtualnym handlu.',
        ],
      },
      {
        title: 'Wirtualna i rozszerzona rzeczywistość – nowy wymiar doświadczeń',
        paragraphs: [
          'Rozwój VR (Virtual Reality) i AR (Augmented Reality) jest ściśle związany z przyszłością grafiki 3D. To właśnie jakość modeli 3D i ich realistyczna integracja z otoczeniem decyduje o tym, jak immersyjne stają się te doświadczenia.',
          'W ciągu najbliższych lat spodziewać się można popularyzacji okularów AR. To urządzenia o wysokiej rozdzielczości, które pozwolą nakładać trójwymiarowe elementy na realny świat z niespotykaną dotąd precyzją. Przykłady? Wirtualna przymiarka ubrań. Cyfrowe przewodniki po muzeach. Wizualizacje mieszkań, czyli wirtualny spacer „na żywo” bez konieczności wychodzenia z domu.',
        ],
      },
      {
        title: 'Sztuczna inteligencja i automatyzacja – nowe narzędzia dla twórców',
        paragraphs: [
          'AI już teraz odgrywa znaczącą rolę w branży 3D. A jej wpływ będzie tylko rósł. Zamiast godzinami ręcznie modelować szczegóły postaci czy scenografii, twórcy korzystają z narzędzi, które potrafią generować obiekty na podstawie prostych szkiców, zdjęć lub komend tekstowych.',
          'To nie oznacza końca dla grafików 3D – wręcz przeciwnie. Zmienia się jednak ich rola. Nie będą ręcznie wykonywać każdej operacji. Coraz częściej staną się „dyrygentami” całych zestawów narzędzi opartych na AI. Nadzorując proces twórczy, nadadzą mu ostateczny kształt.',
        ],
      },
      {
        title: 'Grafika 3D w medycynie, edukacji i przemyśle',
        paragraphs: [
          'Grafikę 3D najczęściej kojarzymy z grami czy filmami. Ale jej przyszłość w dużej mierze związana jest z zastosowaniami praktycznymi. Już teraz trójwymiarowe modele wykorzystywane są w:',
          {
            list: [
              'chirurgii do planowania skomplikowanych operacji,',
              'w edukacji do nauki anatomii czy fizyki,',
              'w przemyśle – do tworzenia cyfrowych bliźniaków maszyn i procesów produkcyjnych.',
            ],
          },
          'W perspektywie kilku lat takie zastosowania staną się normą. Wirtualne laboratoria, realistyczne symulatory czy cyfrowe szkolenia. Będzie to codzienność, a nie ciekawostka technologiczna.',
        ],
      },
      {
        title: 'Dostępność tworzenia',
        paragraphs: [
          'Jeszcze dekadę temu tworzenie zaawansowanej grafiki 3D było zarezerwowane dla profesjonalnych studiów z ogromnymi budżetami. Dziś, dzięki darmowym programom takim jak Blender, rozwojowi chmury obliczeniowej i coraz bardziej intuicyjnym interfejsom, niemal każdy może rozpocząć przygodę z grafiką 3D.',
          'W przyszłości tworzenie wysokiej jakości modeli czy animacji może być tak powszechne jak dziś obróbka zdjęć. To otwiera drzwi dla tysięcy twórców, edukatorów, a nawet dzieci, które od najmłodszych lat będą mogły budować własne światy w 3D.',
        ],
      },
      {
        title: 'Podsumowanie – przyszłość grafiki 3D to więcej niż obraz',
        paragraphs: [
          'Grafika 3D przestaje być jedynie środkiem wyrazu wizualnego. Staje się językiem komunikacji, narzędziem edukacji, platformą handlu i kluczem do nowych doświadczeń. Przyszłość tej technologii to nie tylko lepsza jakość obrazu, ale też głębsza integracja z codziennym życiem.',
          'Czy stoimy u progu nowej ery rzeczywistości cyfrowej? Wszystko na to wskazuje. Grafika 3D nie tylko przetrwa – ona zdominuje sposób, w jaki będziemy tworzyć, uczyć się i doświadczać świata.',
        ],
      },
    ],
    course: 'grafika-3d',
  },
  {
    slug: 'jak-zbudowac-swoje-pierwsze-portfolio-graficzne',
    related: [
      'male-nawyki-ktore-realnie-poprawiaja-jakosc-projektow-graficznych',
      'projektowanie-opakowan-dlaczego-wyglad-produktu-ma-znaczenie',
    ],
    title: 'Jak zbudować swoje pierwsze portfolio graficzne?',
    description: 'Uczysz się grafiki komputerowej i chcesz zdobyć pierwsze zlecenia lub aplikować na staż czy pracę?',
    category: 'grafika-i-marketing',
    author: 'Bolesław Chrobry',
    date: '2025-05-20',
    readMinutes: 4,
    image: coverPortfolio,
    imageAlt: '',
    intro: [
      'Poradnik dla osób chcących wejść na rynek pracy lub zdobywać zlecenia',
      'Uczysz się grafiki komputerowej i chcesz zdobyć pierwsze zlecenia lub aplikować na staż czy pracę? Jedno jest pewne – potrzebujesz portfolio. Dobre portfolio to Twoja wizytówka, Twoje CV i Twoja reklama w jednym. Dzięki niemu możesz przekonać potencjalnego klienta lub pracodawcę, że warto Ci zaufać. Jak więc zbudować swoje pierwsze portfolio graficzne?',
    ],
    sections: [
      {
        title: '1. Zrozum czym jest portfolio i dlaczego jest tak ważne',
        paragraphs: [
          'Portfolio to zbiór Twoich najlepszych projektów – zaprezentowanych w sposób estetyczny i przemyślany. Nie musi być ogromne. Liczy się jakość, a nie ilość. W portfolio możesz pokazać:',
          {
            list: [
              'swój styl i umiejętności,',
              'różnorodność projektów, jakie potrafisz stworzyć,',
              'proces twórczy (jeśli to możliwe),',
              'zrozumienie zasad projektowania.',
            ],
          },
        ],
      },
      {
        title: '2. Wybierz co chcesz pokazać',
        paragraphs: [
          'Jeśli dopiero zaczynasz przygodę z grafiką zapewne nie dysponujesz sporym zasobem swoich prac. Ale pamiętaj, że w portfolio nie musisz mieć prawdziwych zleceń. Możesz w nim umieścić:',
          {
            list: [
              'projekty z zajęć i ćwiczeń szkolnych,',
              'fikcyjne zlecenia, np. zaprojektuj logo dla wymyślonej firmy, plakat wydarzenia, okładkę albumu itp.,',
              'redesigny, np. nowa wersja istniejącej strony lub aplikacji,',
              'projekty konkursowe, nawet jeśli nie wygrały.',
            ],
          },
          'Pokaż różne formaty: logo, ilustracje, bannery, plakaty, layouty stron, animacje – wszystko, co odzwierciedla Twoje umiejętności.',
        ],
      },
      {
        title: '3. Zadbaj o formę prezentacji swoich projektów',
        paragraphs: [
          'Samo wrzucenie JPG-ów to za mało. Dobre portfolio pokazuje nie tylko efekt końcowy, ale też kontekst. Przy każdym projekcie dodaj:',
          {
            list: [
              'krótki opis (co to za projekt, cel, dla kogo, jaką miałeś wizję),',
              'proces twórczy – szkice, moodboardy, wersje robocze (jeśli chcesz pokazać swoją drogę),',
              'mockupy – np. jak Twoje logo wygląda na wizytówce, plakat w przestrzeni miejskiej itp.',
            ],
          },
          'Możesz skorzystać z darmowych mockupów dostępnych w internecie, np. graphicsfuel.com',
        ],
      },
      {
        title: '4. Wybierz platformę',
        paragraphs: [
          'Masz kilka opcji na prezentację swojego portfolio:',
          {
            list: [
              'Behance – to popularna platforma dla grafików. Jest darmowa i łatwa w użyciu',
              'Adobe Portfolio – darmowa dla posiadaczy Adobe CC',
              'strona internetowa – własna domena daje większą kontrolę i wygląda profesjonalnie. Można zacząć od prostych kreatorów (np. Wix, Webflow, WordPress)',
              'PDF – to wersja do wysyłki bezpośredniej, np. na maila zleceniodawcy',
            ],
          },
        ],
      },
      {
        title: '5. Pokaż swoją osobowość',
        paragraphs: [
          'Portfolio to nie tylko projekty – to Ty. A więc wykorzystaj okazję do pokazania siebie. Dodaj:',
          {
            list: [
              'krótką notkę o sobie,',
              'kontakt (e‑mail, social media, LinkedIn),',
              'linki do innych projektów – np. profil z rysunkami na Instagramie, kanał YouTube, Dribbble.',
            ],
          },
          'Jeśli masz charakterystyczny styl – nie bój się go pokazać! Zleceniodawcy często szukają osobowości, a nie “uniwersalnego wykonawcy”.',
        ],
      },
      {
        title: '6. Aktualizuj i selekcjonuj',
        paragraphs: [
          'Twoje portfolio to żywy dokument – powinno rosnąć razem z Tobą. Usuwaj starsze lub słabsze prace. Dodawaj nowe. Rozwijaj opisy i układ. Ale pamiętaj… lepiej mieć 6 świetnych projektów niż 20 przeciętnych.',
        ],
      },
      {
        title: '7. Zadbaj o estetykę i spójność',
        paragraphs: [
          'Twoje portfolio również jest projektem graficznym. Nie może wyglądać przypadkowo. Dlatego zadbaj o:',
          {
            list: [
              'spójną kolorystykę i typografię,',
              'logiczny układ (menu, sekcje, kategorie),',
              'estetyczne tło, marginesy, nagłówki.',
            ],
          },
        ],
      },
      {
        title: 'Podsumowanie',
        paragraphs: [
          'Twoje pierwsze portfolio to przepustka do świata zawodowej grafiki. Nie czekaj na “idealny moment”. Zrób pierwszy krok, pokaż swoje umiejętności i stale rozwijaj swoją prezentację. Z czasem nabierzesz pewności i doświadczenia, a Twoje portfolio będzie się stopniowo powiększać.',
        ],
      },
    ],
    course: 'graphic-designer',
  },
]

const getBlogArticle = (slug) => BLOG_ARTICLES.find((article) => article.slug === slug)

/** "Czytaj także" links of an article ({ label, href }); a mistyped slug throws, so it shows at once. */
export const getRelatedLinks = ({ related, shortCourses = [] }) => [
  ...related.map((slug) => ({ label: getBlogArticle(slug).title, href: blogPostPath(slug) })),
  ...shortCourses.map((slug) => ({ label: `Kurs krótki: ${getShortCoursePage(slug).title}`, href: shortCoursePath(slug) })),
]

/** Article for the URL /blog/<slug> or undefined (the blog list and the "w budowie" placeholder are other pages). */
export function findBlogArticle(pathname) {
  const [, root, slug] = normalizePath(pathname).split('/')
  return root === 'blog' ? getBlogArticle(slug) : undefined
}
