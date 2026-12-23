import { COPY } from '@/components/contact-form-config.jsx'
import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import businessCenterIcon from '@/assets/icons/business-center.svg'
import handshakeIcon from '@/assets/icons/handshake.svg'
import savingsIcon from '@/assets/icons/savings.svg'
// Temporary image: the one in Figma (media/team-color-wheel-desk) has an "Unsplash+" watermark, so for now it is a
// clean image from the short courses. Once the right one is chosen, replace this import (plan, "Do decyzji" 1).
import matchingImage from '@/assets/short-courses/workspace-tablet-drawing.png'
import Faq from '@/site/sections/content/Faq.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import TrainingTopics from '@/site/sections/content/TrainingTopics.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import ForCompaniesHero from '@/site/sections/hero/ForCompaniesHero.jsx'
import FundingOptions from '@/site/sections/offer/FundingOptions.jsx'
import ProcessSteps from '@/site/sections/offer/ProcessSteps.jsx'
import { useSeo } from '@/hooks/useSeo.js'
import { FOR_COMPANIES_PATH, FUNDING_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Dla firm', href: FOR_COMPANIES_PATH },
]

// Target of both "Zamów wycenę" buttons (hero and steps): the form at the bottom of this page.
const QUOTE_HREF = '#contact'

const MATCHING_ITEMS = [
  'Zakres: jeden temat albo kilka połączonych, np. InDesign i przygotowanie do druku.',
  'Poziom: od podstaw albo dla osób, które już pracują w programie.',
  'Forma, termin i liczba godzin: online lub w Krakowie, w terminie ustalonym z firmą.',
]

const COOPERATION_STEPS = [
  {
    number: 1,
    title: 'Zapytanie',
    description: 'Opisz temat, potrzeby zespołu i orientacyjną liczbę osób. Formularz zajmie ok. 2 minuty.',
  },
  {
    number: 2,
    title: 'Program i wycena',
    description: 'Proponujemy zakres, poziom, formę, termin i cenę. Wycena jest bezpłatna i niezobowiązująca.',
  },
  {
    number: 3,
    title: 'Realizacja szkolenia',
    description: 'Zespół ćwiczy na praktycznych zadaniach. Każdy uczestnik dostaje certyfikat.',
  },
]

const FUNDING_SOURCES = [
  {
    icon: accountBalanceIcon,
    title: 'Budżet firmy',
    description: 'Firma pokrywa całość kosztu albo część, a resztę uczestnicy.',
  },
  {
    icon: businessCenterIcon,
    title: 'Krajowy Fundusz Szkoleniowy',
    description: 'Pracodawca składa wniosek w naborze urzędu pracy właściwego dla firmy.',
  },
  {
    icon: savingsIcon,
    title: 'Inne programy',
    description: 'Zapytaj w sekretariacie o aktualne nabory, z których można sfinansować szkolenie.',
  },
  {
    icon: handshakeIcon,
    title: 'Pomoc szkoły',
    description: 'Przygotujemy ofertę z programem i kosztem szkolenia, potrzebną do wniosku.',
  },
]

// Answer 1 is from Figma. The others are collapsed in Figma and could not be read, so they come from the PS-redesign
// documents: to be confirmed by the school (plan, "Do decyzji" 9).
const QUESTIONS = [
  {
    question: 'Ile kosztuje szkolenie dla firmy?',
    answer:
      'Cenę ustalamy indywidualnie. Zależy od tematu, liczby godzin, liczby osób i formy zajęć. Wycena jest bezpłatna i niezobowiązująca.',
  },
  {
    question: 'Czy program musi być taki sam jak w katalogu?',
    answer:
      'Nie. Możesz wskazać tematy z katalogu albo opisać zadania zespołu. Program ustalimy pod potrzeby i poziom grupy.',
  },
  {
    question: 'Gdzie i kiedy odbywają się zajęcia?',
    answer: 'Online albo w Krakowie, w terminie ustalonym z firmą.',
  },
  {
    question: 'Jakie dokumenty dostanie firma i uczestnicy?',
    answer: 'Każdy uczestnik dostaje certyfikat Publishing School. Firma dostaje fakturę.',
  },
]

/**
 * The Dla firm page (Figma: Page / Dla firm, 6903:39539). The plan describes the sections and their status:
 * docs/superpowers/plans/2026-12-10-podstrona-dla-firm.md. The tab title is a working one, pending approval.
 */
export default function ForCompanies() {
  useSeo(FOR_COMPANIES_PATH)

  return (
    <>
      <ForCompaniesHero breadcrumb={BREADCRUMB} quoteHref={QUOTE_HREF} />
      <TrainingTopics />
      <MediaSplit
        image={matchingImage}
        badge="Dopasowanie"
        title="Co dopasujemy do Twojego zespołu"
        description="Program układamy pod zadania, które zespół wykonuje w firmie. Na zajęciach uczestnicy pracują na praktycznych zadaniach. Przed szkoleniem ustalamy:"
        items={MATCHING_ITEMS}
      />
      <ProcessSteps
        mobileStart
        className="lg:pb-24"
        badge="Współpraca"
        title="Od zapytania do szkolenia w trzech krokach"
        description="Sekretariat prowadzi Cię przez każdy etap, od wyceny po certyfikat."
        steps={COOPERATION_STEPS}
        cta={{ label: 'Zamów wycenę', href: QUOTE_HREF }}
      />
      <FundingOptions
        badge="Finansowanie"
        title="Jak można sfinansować szkolenie"
        description="Dostępność wsparcia zależy od aktualnych naborów i decyzji instytucji. Dokumenty ze strony szkoły przygotujemy na zapytanie."
        items={FUNDING_SOURCES}
        cta={{ label: 'Sprawdź możliwe dofinansowania', href: FUNDING_PATH }}
      />
      <Faq
        className="lg:pt-24"
        title="Pytania przed zamówieniem szkolenia"
        description="Koszt, program, organizacja i formalności."
        items={QUESTIONS}
      />
      {/* The section heading has the same copy as the business form, so I take it from there. */}
      <Contact
        badge="Wycena"
        title={COPY.business.title}
        description={COPY.business.lead}
        formType="business"
        showRating
        showNote
      />
    </>
  )
}
