import addAdIcon from '@/assets/icons/add-ad.svg'
import adjustIcon from '@/assets/icons/adjust.svg'
import altRouteIcon from '@/assets/icons/alt-route.svg'
import assignmentIcon from '@/assets/icons/assignment.svg'
import campaignIcon from '@/assets/icons/campaign.svg'
import codeXmlIcon from '@/assets/icons/code-xml.svg'
import cropSquareIcon from '@/assets/icons/crop-square.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import descriptionIcon from '@/assets/icons/description.svg'
import designServicesIcon from '@/assets/icons/design-services.svg'
import dictionaryIcon from '@/assets/icons/dictionary.svg'
import editDocumentIcon from '@/assets/icons/edit-document.svg'
import editLineIcon from '@/assets/icons/edit-line.svg'
import editIcon from '@/assets/icons/edit.svg'
import globeIcon from '@/assets/icons/globe.svg'
import localLibraryIcon from '@/assets/icons/local-library.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import monitorIcon from '@/assets/icons/monitor.svg'
import personIcon from '@/assets/icons/person.svg'
import photoCameraIcon from '@/assets/icons/photo-camera.svg'
import printAddIcon from '@/assets/icons/print-add.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import screenshotMonitorIcon from '@/assets/icons/screenshot-monitor.svg'
import tileLargeIcon from '@/assets/icons/tile-large.svg'
import videocamIcon from '@/assets/icons/videocam.svg'
import workspacePremiumIcon from '@/assets/icons/workspace-premium.svg'
import { SHORT_COURSES_PATH, shortCoursePath } from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Kursy krótkie z Figmy (List / Courses, 5299:118675), w kolejności filtra „Wszystkie”.
// - `slug`: adres kursu i wartość `?kurs=` w formularzu; ten sam co w short-course-content.js;
// - `date`: najbliższy termin (RRRR-MM-DD), tylko kursy z podstroną i potwierdzonym terminem; bez niego karta
//   pokazuje „Termin do ustalenia”;
// - `dateText`: napis na karcie zamiast daty, gdy zajęcia trwają kilka dni (`date` to pierwszy z nich, do sortowania);
// - `hours`: godziny dydaktyczne;
// - `href` i `linkLabel`: kurs z podstroną prowadzi do niej („Zobacz kurs”), pozostałe do formularza na liście
//   z nazwą kursu w adresie („Zapytaj o termin”).
export const SHORT_COURSES = [
  {
    slug: 'webflow-od-podstaw',
    title: 'Webflow od podstaw',
    description:
      'Zbuduj responsywną stronę bez kodowania. Przenieś projekt z Figmy do Webflow i naucz się zarządzać treścią w CMS.',
    category: 'web-i-ux',
    icon: globeIcon,
    hours: 20,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=webflow-od-podstaw#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'wordpress-od-podstaw',
    title: 'WordPress od podstaw',
    description:
      'Stwórz własną stronę www. Poznaj motywy, wtyczki, edytory Gutenberg i Elementor oraz publikowanie treści.',
    category: 'web-i-ux',
    icon: codeXmlIcon,
    hours: 21,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=wordpress-od-podstaw#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'ui-user-interface',
    title: 'UI – User Interface',
    description:
      'Poznaj zasady projektowania interfejsów i etapy pracy nad produktem. Dopasuj wygląd do potrzeb użytkowników.',
    category: 'web-i-ux',
    icon: screenshotMonitorIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=ui-user-interface#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'ux-user-experience',
    title: 'UX – User Experience',
    description:
      'Poznaj proces UX, heurystyki użyteczności i pracę z personami. Projektuj na podstawie potrzeb użytkowników.',
    category: 'web-i-ux',
    icon: altRouteIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=ux-user-experience#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'canva-grafiki-i-rolki',
    title: 'Canva – grafiki i rolki',
    description:
      'Twórz materiały do social mediów i na www. Wykorzystaj szablony, własne grafiki oraz wideo w projektach Canvy.',
    category: 'grafika-i-marketing',
    icon: campaignIcon,
    hours: 12,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=canva-grafiki-i-rolki#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'photoshop-od-podstaw',
    title: 'Photoshop od podstaw',
    description:
      'Poznaj warstwy, maski i edycję kolorów. Przygotuj własny kolaż i fotomontaż oraz naucz się kadrowania zdjęć.',
    category: 'grafika-i-marketing',
    icon: photoCameraIcon,
    hours: 12,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=photoshop-od-podstaw#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'photoshop-edycja-zdjec',
    title: 'Photoshop – edycja zdjęć',
    description:
      'Popraw zdjęcia do reklamy, social mediów i fotobanków. Retuszuj, koryguj barwy i przygotuj pliki do publikacji.',
    category: 'grafika-i-marketing',
    icon: cropSquareIcon,
    hours: 13,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=photoshop-edycja-zdjec#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'photoshop-grafiki-do-sieci',
    title: 'Photoshop – grafiki do sieci',
    description:
      'Poznaj podstawowe funkcje Photoshopa. Obrabiaj zdjęcia i twórz grafiki do social mediów oraz na strony www.',
    category: 'grafika-i-marketing',
    icon: addAdIcon,
    hours: 14,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=photoshop-grafiki-do-sieci#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'animacje-w-photoshopie',
    title: 'Animacje w Photoshopie',
    description:
      'Twórz w Photoshopie animacje i krótkie filmy do social mediów, na strony www i na ekrany reklamowe.',
    category: 'grafika-i-marketing',
    icon: monitorIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=animacje-w-photoshopie#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'photoshop-zaawansowany',
    title: 'Photoshop zaawansowany',
    description:
      'Rozwiń umiejętności retuszu i korekcji barw. Pracuj z maskami, warstwami dopasowania i zdjęciami do druku.',
    category: 'grafika-i-marketing',
    icon: adjustIcon,
    hours: 13,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=photoshop-zaawansowany#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'illustrator-od-podstaw',
    title: 'Illustrator od podstaw',
    description:
      'Twórz ilustracje wektorowe, logotypy i materiały reklamowe. Poznaj narzędzia, warstwy, kolory i gradienty.',
    category: 'grafika-i-marketing',
    icon: editLineIcon,
    hours: 12,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=illustrator-od-podstaw#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'illustrator-zaawansowany',
    title: 'Illustrator zaawansowany',
    description:
      'Projektuj identyfikację wizualną, ikony i ilustracje. Przygotuj pliki do druku i internetu oraz własne portfolio.',
    category: 'grafika-i-marketing',
    icon: designServicesIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=illustrator-zaawansowany#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'identyfikacja-wizualna',
    title: 'Identyfikacja wizualna',
    description:
      'Zaprojektuj logo, wizytówkę, baner internetowy i księgę znaku. Kurs dla osób, które znają podstawy Illustratora.',
    category: 'grafika-i-marketing',
    icon: workspacePremiumIcon,
    hours: 13,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=identyfikacja-wizualna#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'pierwsze-kroki-w-animacji',
    title: 'Pierwsze kroki w animacji',
    description:
      'Zacznij od pomysłu, scenariusza i storyboardu. Stwórz pierwszy projekt animacji w After Effects.',
    category: 'grafika-i-marketing',
    icon: rocketLaunchIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=pierwsze-kroki-w-animacji#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'animacje-w-after-effects',
    title: 'Animacje w After Effects',
    description:
      'Ożyw tekst i grafikę. Poznaj warstwy, maski i efekty, zmontuj materiał wideo oraz przygotuj końcowy render.',
    category: 'grafika-i-marketing',
    icon: videocamIcon,
    hours: 16,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=animacje-w-after-effects#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'montaz-w-final-cut-pro-x',
    title: 'Montaż w Final Cut Pro X',
    description:
      'Zmontuj film od importu materiału do eksportu. Pracuj z bibliotekami, projektami, efektami i dźwiękiem.',
    category: 'grafika-i-marketing',
    icon: videocamIcon,
    hours: 17,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=montaz-w-final-cut-pro-x#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'copywriting-z-ai',
    title: 'Copywriting z AI',
    description:
      'Ćwicz pisanie tekstów reklamowych i rozwijaj warsztat copywritera. Wykorzystaj AI jako wsparcie w pracy nad treścią.',
    category: 'grafika-i-marketing',
    icon: editIcon,
    hours: 13,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=copywriting-z-ai#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'marketing-realnie',
    title: 'Marketing – realnie!',
    description:
      'Zbuduj plan marketingowy dla marki osobistej, małej firmy lub akcji społecznej. Wybierz kanały, które działają.',
    category: 'grafika-i-marketing',
    icon: campaignIcon,
    hours: 13,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=marketing-realnie#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'indesign-od-podstaw',
    title: 'InDesign od podstaw',
    description:
      'Poznaj InDesign i przygotuj własną publikację wielostronicową. Zacznij pracę z narzędziami do składu.',
    category: 'dtp-i-druk',
    icon: menuBookIcon,
    hours: 14,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=indesign-od-podstaw#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'indesign-poziom-sredni',
    title: 'InDesign – poziom średni',
    description:
      'Swobodnie edytuj materiały wydawnicze i reklamowe. Pracuj z wyliczeniami, inicjałami i stylami w dłuższych tekstach.',
    category: 'dtp-i-druk',
    icon: localLibraryIcon,
    hours: 14,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=indesign-poziom-sredni#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'indesign-zaawansowany',
    title: 'InDesign zaawansowany',
    description:
      'Usprawnij skład publikacji dzięki stylom i GREP. Pracuj z grafiką oraz przygotuj dokumenty do drukowania.',
    category: 'dtp-i-druk',
    icon: editDocumentIcon,
    date: '2027-01-15',
    dateText: '15, 16, 22 i 23 stycznia',
    hours: 16,
    location: 'Online',
    href: shortCoursePath('indesign-zaawansowany'),
    linkLabel: CTA_LABELS.viewCourse,
  },
  {
    slug: 'typografia-w-projektowaniu',
    title: 'Typografia w projektowaniu',
    description:
      'Dobieraj kroje pisma i buduj czytelny układ. Poznaj zasady typografii w projektach do druku i internetu.',
    category: 'dtp-i-druk',
    icon: dictionaryIcon,
    hours: 12,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=typografia-w-projektowaniu#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'zarzadzanie-barwa',
    title: 'Zarządzanie barwą',
    description:
      'Oddaj do druku pliki bez niespodzianek w kolorze. Poznaj RGB i CMYK, profile ICC i proofing.',
    category: 'dtp-i-druk',
    icon: printAddIcon,
    date: '2027-01-16',
    dateText: '16 i 17 stycznia',
    hours: 11,
    location: 'Online',
    href: shortCoursePath('zarzadzanie-barwa'),
    linkLabel: CTA_LABELS.viewCourse,
  },
  {
    slug: 'techniki-drukowania',
    title: 'Techniki drukowania',
    description:
      'Wybierz właściwą drukarnię i najkorzystniejszy kosztorys. Poznaj techniki druku i pracę drukarni.',
    category: 'dtp-i-druk',
    icon: printAddIcon,
    date: '2027-01-13',
    dateText: '13, 15 i 16 stycznia',
    hours: 12,
    location: 'Online',
    href: shortCoursePath('techniki-drukowania'),
    linkLabel: CTA_LABELS.viewCourse,
  },
  {
    slug: 'materialy-poligraficzne',
    title: 'Materiały poligraficzne',
    description:
      'Poznaj papiery i materiały, które proponują drukarnie. Dobierz je do projektu i zaplanuj jego realizację.',
    category: 'dtp-i-druk',
    icon: descriptionIcon,
    hours: 12,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=materialy-poligraficzne#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'edycja-opakowan',
    title: 'Edycja opakowań',
    description:
      'Przygotuj opakowanie do druku cyfrowego, offsetowego i flekso. Pracuj z wykrojnikami, uszlachetnieniami i kodami.',
    category: 'dtp-i-druk',
    icon: tileLargeIcon,
    hours: 17,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=edycja-opakowan#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'redakcja-i-korekta-publikacji',
    title: 'Redakcja i korekta publikacji',
    description:
      'Poznaj zasady redakcji technicznej i korekty. Przygotuj reklamy, katalogi i książki do druku bez błędów.',
    category: 'dtp-i-druk',
    icon: assignmentIcon,
    hours: 20,
    location: 'Online',
    href: `${SHORT_COURSES_PATH}?kurs=redakcja-i-korekta-publikacji#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'blender-3d-od-podstaw',
    title: 'Blender 3D od podstaw',
    description:
      'W 3 dni stwórz własną scenę 3D: model, tekstury i światło. Zacznij od zera i wykonaj render do portfolio.',
    category: 'grafika-3d',
    icon: deployedCodeIcon,
    date: '2027-01-09',
    dateText: '9, 10 i 16 stycznia',
    hours: 14,
    location: 'Online',
    href: shortCoursePath('blender-3d-od-podstaw'),
    linkLabel: CTA_LABELS.viewCourse,
  },
  {
    slug: 'animacja-w-blenderze-3d',
    title: 'Animacja w Blenderze 3D',
    description:
      'Postaw pierwsze kroki w animacji 3D. Poznaj możliwości Blendera i rozpocznij pracę nad ruchem w scenie.',
    category: 'grafika-3d',
    icon: videocamIcon,
    hours: 20,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=animacja-w-blenderze-3d#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
  {
    slug: 'postacie-3d-w-mudbox',
    title: 'Postacie 3D w Mudbox',
    description:
      'Poznaj cyfrowe rzeźbienie i twórz trójwymiarowe postacie do gier, animacji oraz projektów filmowych.',
    category: 'grafika-3d',
    icon: personIcon,
    hours: 18,
    location: 'Online lub Kraków',
    href: `${SHORT_COURSES_PATH}?kurs=postacie-3d-w-mudbox#contact`,
    linkLabel: CTA_LABELS.askTerm,
  },
]

// Działy w kolejności filtrów; nazwa jest też napisem plakietki na karcie.
export const SHORT_COURSE_CATEGORIES = {
  'dtp-i-druk': 'DTP i druk',
  'grafika-i-marketing': 'Grafika i marketing',
  'grafika-3d': 'Grafika 3D',
  'web-i-ux': 'Web design',
}

// Filtry po dziale (FilteredList), po jednym na dział; działają na każdej liście, której elementy mają
// `category` (kursy krótkie, kadra).
export const CATEGORY_FILTERS = Object.entries(SHORT_COURSE_CATEGORIES).map(([category, label]) => ({
  label,
  pick: (items) => items.filter((item) => item.category === category),
}))

// Filtry listy kursów. „Najbliższe” jest pierwsze (domyślne) i pokazuje wszystkie kursy: najpierw te z konkretnym
// terminem, od najwcześniejszego, potem kursy z terminem do ustalenia w kolejności z danych.
export const SHORT_COURSE_FILTERS = [
  {
    label: 'Najbliższe',
    pick: (courses) => [
      ...courses.filter((course) => course.date).sort((a, b) => a.date.localeCompare(b.date)),
      ...courses.filter((course) => !course.date),
    ],
  },
  ...CATEGORY_FILTERS,
]
