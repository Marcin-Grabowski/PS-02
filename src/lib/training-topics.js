import altRouteIcon from '@/assets/icons/alt-route.svg'
import campaignIcon from '@/assets/icons/campaign.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import editIcon from '@/assets/icons/edit.svg'
import menuBookIcon from '@/assets/icons/menu-book.svg'
import photoCameraIcon from '@/assets/icons/photo-camera.svg'

// Company training topics in one place: the cards on /dla-firm and the "Temat szkolenia" list in the quote form.
// `category` is the icon color (see Wrapper).
export const TRAINING_TOPICS = [
  {
    title: 'Materiały marketingowe',
    category: 'grafika-i-marketing',
    icon: campaignIcon,
    description: 'Grafiki do social mediów, reklamy i prezentacje w Photoshopie, Illustratorze i Canvie.',
  },
  {
    title: 'Teksty i treści z AI',
    category: 'grafika-i-marketing',
    icon: editIcon,
    description: 'Posty, opisy produktów i teksty reklamowe pisane z pomocą narzędzi AI.',
  },
  {
    title: 'Wideo i animacja',
    category: 'grafika-i-marketing',
    icon: photoCameraIcon,
    description: 'Montaż filmów i animacje do social mediów w Final Cut Pro i After Effects.',
  },
  {
    title: 'Przygotowanie do druku',
    category: 'dtp-i-druk',
    icon: menuBookIcon,
    description: 'Skład katalogów, ulotek i raportów w InDesignie oraz pliki gotowe dla drukarni.',
  },
  {
    title: 'Projektowanie stron',
    category: 'web-i-ux',
    icon: altRouteIcon,
    description: 'Projekty stron w Figmie, podstawy UX oraz strony w Webflow i WordPressie.',
  },
  {
    title: 'Wizualizacje 3D',
    category: 'grafika-3d',
    icon: deployedCodeIcon,
    description: 'Modele i wizualizacje produktów w Blenderze.',
  },
]
