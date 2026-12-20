import { findLongCourse } from '@/site/long-courses.js'
import { findShortCourse } from '@/site/short-course-content.js'
import {
  ADMISSIONS_PATH,
  CONTACT_PATH,
  FOR_COMPANIES_PATH,
  FUNDING_PATH,
  HOME_PATH,
  SHORT_COURSES_PATH,
  normalizePath,
} from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Przycisk w nagłówku dopasowany do podstrony (Figma ma wszędzie „Zapytaj o kurs” do /kontakt; to celowe
// odstępstwo). `recruitment` steruje blokiem „Rekrutacja trwa” w menu mobilnym: mówi o naborze na kursy roczne.
const DEFAULT = { label: CTA_LABELS.askCourse, href: CONTACT_PATH, recruitment: true }
const ASK_HERE = { ...DEFAULT, href: '#contact' }
const ENROLL = { ...DEFAULT, label: CTA_LABELS.enroll, href: '#enrollment-form' }
const SHORT_ENROLL = { ...ENROLL, recruitment: false }

// '' to strona główna pod `/` po normalizacji.
const PAGES = {
  '': ASK_HERE,
  [HOME_PATH]: ASK_HERE,
  [ADMISSIONS_PATH]: ASK_HERE,
  [FUNDING_PATH]: ASK_HERE,
  [SHORT_COURSES_PATH]: ASK_HERE,
  [CONTACT_PATH]: ASK_HERE,
  [FOR_COMPANIES_PATH]: { ...ASK_HERE, label: CTA_LABELS.quote, recruitment: false },
}

/** Tekst, cel i blok rekrutacji przycisku nagłówka dla adresu `pathname`. */
export const getHeaderCta = (pathname) =>
  findLongCourse(pathname)
    ? ENROLL
    : findShortCourse(pathname)
      ? SHORT_ENROLL
      : (PAGES[normalizePath(pathname)] ?? DEFAULT)
