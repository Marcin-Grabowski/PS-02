import { slugify } from '@/lib/slugify.js'
import ArticleShare from '@/site/sections/content/ArticleShare.jsx'
import ArticleToc from '@/site/sections/content/ArticleToc.jsx'

/**
 * Treść artykułu w układzie bloku „Blog content” (Creative Tim): wąska kolumna z obrazem, wstępem, śródtytułami h2
 * z akapitami i paskiem tagów i udostępniania na dole (ArticleShare); od `lg` po prawej spis treści (ArticleToc).
 * Styl z lokalnych tokenów: kolumna z tekstem zajmuje całą szerokość obok spisu (80 px odstępu), tekst body/md, śródtytuły h4 (od `sm` h3).
 * - `image` i `imageAlt` (pusty, gdy obraz jest ozdobą); `intro`: akapity bez nagłówka;
 * - `sections`: lista { title, paragraphs }; `tags`: opcjonalna lista napisów.
 */
export default function ArticleContent({ image, imageAlt, intro, sections, tags }) {
  return (
    <div className="section-gutter flex flex-col items-center pb-8 lg:pb-12">
      <div className="section-container grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-x-20">
        <div className="flex w-full flex-col gap-8">
          <img
            src={image}
            alt={imageAlt}
            width="1600"
            height="900"
            fetchPriority="high"
            className="aspect-video w-full rounded-3xl object-cover"
          />
          <div className="flex max-w-[60ch] flex-col gap-4 text-body-md">
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {sections.map(({ title, paragraphs }) => (
            <section key={title} aria-labelledby={slugify(title)} className="flex max-w-[60ch] flex-col gap-4">
              <h2 id={slugify(title)} className="text-h4 text-balance sm:text-h3">{title}</h2>
              {paragraphs.map((block) =>
                typeof block === 'string' ? (
                  <p key={block} className="text-body-md">
                    {block}
                  </p>
                ) : (
                  <ul key={block.list[0]} className="ml-5 flex list-disc flex-col gap-2 text-body-md">
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <ArticleShare tags={tags} />
        </div>
        <ArticleToc sections={sections} />
      </div>
    </div>
  )
}
