import { slugify } from '@/lib/slugify.js'
import ArticleShare from '@/site/sections/content/ArticleShare.jsx'
import ArticleToc from '@/site/sections/content/ArticleToc.jsx'

/**
 * Article body laid out like the "Blog content" block (Creative Tim): a narrow column with the image, intro, h2
 * subheadings with paragraphs, and a tags and sharing bar at the bottom (ArticleShare); from `lg` a table of
 * contents on the right (ArticleToc). Styled with local tokens: the text column takes the whole width next to the
 * contents (80 px gap), text body/md, subheadings h4 (h3 from `sm`).
 * - `image` and `imageAlt` (empty when the image is decorative); `intro`: paragraphs without a heading;
 * - `sections`: a list of { title, paragraphs }; `relatedLinks`: a list of { label, href } under "Czytaj także";
 *   `tags`: optional list of strings.
 */
export default function ArticleContent({ path, image, imageAlt, intro, sections, relatedLinks, tags }) {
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
          <section aria-labelledby="related-title" className="flex max-w-[60ch] flex-col gap-4">
            <h2 id="related-title" className="text-h4 text-balance sm:text-h3">Czytaj także</h2>
            <ul className="ml-5 flex list-disc flex-col gap-2 text-body-md">
              {relatedLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="rounded-sm underline outline-none hover:text-link-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <ArticleShare path={path} tags={tags} />
        </div>
        <ArticleToc sections={sections} />
      </div>
    </div>
  )
}
