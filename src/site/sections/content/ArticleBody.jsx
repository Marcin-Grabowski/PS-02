/**
 * Tekst długiego artykułu: kolumna ok. 65–75 znaków w wierszu, śródtytuły h2 i akapity body/md.
 * `sections` to lista { title, paragraphs }; każda sekcja ma własny nagłówek, więc czytnik ekranu
 * może po nich nawigować.
 */
export default function ArticleBody({ sections }) {
  return (
    <div className="section-gutter flex flex-col items-center py-8 lg:py-12">
      <div className="section-container">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
          {sections.map(({ title, paragraphs }) => (
            <section key={title} className="flex flex-col gap-4">
              <h2 className="text-h4 text-balance sm:text-h3">{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body-md">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
