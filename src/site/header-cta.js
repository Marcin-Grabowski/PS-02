import { findLongCourse } from '@/site/long-courses.js'
import { findShortCourse } from '@/site/short-course-pages.js'
import {
  ADMISSIONS_PATH,
  CONTACT_PATH,
  FOR_COMPANIES_PATH,
  FUNDING_PATH,
  SHORT_COURSES_PATH,
  normalizePath,
} from '@/site/routes.js'
import { CTA_LABELS } from '@/site/cta-labels.js'

// Header button matched to the page (Figma has "Zapytaj o kurs" to /kontakt everywhere; this is a deliberate
// departure). `recruitment` controls the "Rekrutacja trwa" block in the mobile menu: it is about annual course
// enrollment.
const DEFAULT = { label: CTA_LABELS.askCourse, href: CONTACT_PATH, recruitment: true }
const ASK_HERE = { ...DEFAULT, href: '#contact' }
const ENROLL = { ...DEFAULT, label: CTA_LABELS.enroll, href: '#enrollment-form' }
const SHORT_ENROLL = { ...ENROLL, recruitment: false }

// '' is the home page at `/` after normalization.
const PAGES = {
  '': ASK_HERE,
  [ADMISSIONS_PATH]: ASK_HERE,
  [FUNDING_PATH]: ASK_HERE,
  [SHORT_COURSES_PATH]: ASK_HERE,
  [CONTACT_PATH]: ASK_HERE,
  [FOR_COMPANIES_PATH]: { ...ASK_HERE, label: CTA_LABELS.quote, recruitment: false },
}

/** Header button label, target and recruitment block for `pathname`. */
export const getHeaderCta = (pathname) =>
  findLongCourse(pathname)
    ? ENROLL
    : findShortCourse(pathname)
      ? SHORT_ENROLL
      : (PAGES[normalizePath(pathname)] ?? DEFAULT)
