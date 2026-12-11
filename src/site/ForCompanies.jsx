import { COPY } from '@/components/contact-form-config.jsx'
import accountBalanceIcon from '@/assets/icons/account-balance.svg'
import businessCenterIcon from '@/assets/icons/business-center.svg'
import deployedCodeIcon from '@/assets/icons/deployed-code.svg'
import handshakeIcon from '@/assets/icons/handshake.svg'
import rocketLaunchIcon from '@/assets/icons/rocket-launch.svg'
import savingsIcon from '@/assets/icons/savings.svg'
import workIcon from '@/assets/icons/work.svg'
// Zdjęcie tymczasowe: w Figmie (media/team-color-wheel-desk) ma znak wodny „Unsplash+”, więc na razie jest
// czyste zdjęcie z kursów krótkich. Po wyborze właściwego podmień ten import (plan, „Do decyzji” 1).
import matchingImage from '@/assets/kursy-krotkie/workspace-tablet-drawing.png'
import Faq from '@/site/sections/content/Faq.jsx'
import MediaSplit from '@/site/sections/content/MediaSplit.jsx'
import TrainingTopics from '@/site/sections/content/TrainingTopics.jsx'
import Contact from '@/site/sections/contact/Contact.jsx'
import DlaFirmHero from '@/site/sections/hero/DlaFirmHero.jsx'
import FundingOptions from '@/site/sections/offer/FundingOptions.jsx'
import ProcessSteps from '@/site/sections/offer/ProcessSteps.jsx'
import { usePageTitle } from '@/hooks/usePageTitle.js'
import { DLA_FIRM_PATH, DOFINANSOWANIE_PATH, HOME_PATH } from '@/site/routes.js'

const BREADCRUMB = [
  { label: 'Strona główna', href: HOME_PATH },
  { label: 'Dla firm', href: DLA_FIRM_PATH },
]

// Cel obu przycisków „Zamów wycenę” (hero i kroki): formularz na dole tej strony.
const QUOTE_HREF = '#kontakt'

const MATCHING_ITEMS = [
  'Zakres: jeden temat albo kilka połączonych, np. InDesign i przygotowanie do druku.',
  'Poziom: od podstaw albo dla osób, które już pracują w programie.',
  'Forma, termin i liczba godzin: online lub w Krakowie, w terminie ustalonym z firmą.',
]

const COOPERATION_STEPS = [
  {
    icon: rocketLaunchIcon,
    title: '1. Zapytanie',
    description: 'Opisz temat, potrzeby zespołu i orientacyjną liczbę osób. Formularz zajmie ok. 2 minuty.',
  },
  {
    icon: deployedCodeIcon,
    title: '2. Program i wycena',
    description: 'Proponujemy zakres, poziom, formę, termin i cenę. Wycena jest bezpłatna i niezobowiązująca.',
  },
  {
    icon: workIcon,
    title: '3. Realizacja szkolenia',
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

// Odpowiedź 1 jest z Figmy. Pozostałe w Figmie są zwinięte i nie dało się ich odczytać, więc pochodzą
// z dokumentów PS-redesign: do potwierdzenia przez szkołę (plan, „Do decyzji” 9).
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
    answer: 'Każdy uczestnik dostaje certyfikat z hologramem szkoły. Firma dostaje fakturę.',
  },
]

/**
 * Podstrona Dla firm (Figma: Page / Dla firm, 6903:39539). Sekcje i ich stan opisuje plan:
 * docs/superpowers/plans/2026-12-10-podstrona-dla-firm.md. Tytuł karty jest roboczy, do zatwierdzenia.
 */
export default function DlaFirm() {
  usePageTitle('Szkolenia graficzne dla firm | Publishing School')

  return (
    <>
      <DlaFirmHero breadcrumb={BREADCRUMB} quoteHref={QUOTE_HREF} />
      <TrainingTopics />
      <MediaSplit
        image={matchingImage}
        badge="Dopasowanie"
        title="Co dopasujemy do Twojego zespołu"
        description="Program układamy pod zadania, które zespół wykonuje w firmie. Na zajęciach uczestnicy pracują na praktycznych zadaniach. Przed szkoleniem ustalamy:"
        items={MATCHING_ITEMS}
      />
      <ProcessSteps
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
        cta={{ label: 'Sprawdź możliwe dofinansowania', href: DOFINANSOWANIE_PATH }}
      />
      <Faq
        className="lg:pt-24"
        title="Pytania przed zamówieniem szkolenia"
        description="Koszt, program, organizacja i formalności."
        items={QUESTIONS}
      />
      {/* Nagłówek sekcji ma te same teksty co formularz business, więc biorę je stamtąd. */}
      <Contact
        badge="Wycena"
        title={COPY.business.title}
        description={COPY.business.lead}
        formType="business"
        showCall
        showNote
      />
    </>
  )
}
