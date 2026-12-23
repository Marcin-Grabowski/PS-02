import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge.jsx'
import { Icon } from '@/components/ui/icon.jsx'

/**
 * Card / Teacher from Figma (Card/Default in Section / Cards: cards=teacher): 222 px photo at full width, name
 * (h3, subtitle/semibold), role (body/md), subjects (body/sm) and a major badge. Everything except the name is
 * optional (show-photo, show-role, show-subjects, show-tag in Figma).
 * - `photo` is the file URL; it has `alt=""`, because the text next to it names the person;
 * - `items` is [{ icon, label }]: rows with a 20 px icon in a 24 px box (Figma: List with markers, body/sm), like
 *   the meta in CardCourse; the icon is decorative (aria-hidden), the text carries the content;
 * - `tag` is the major badge (Badge ghost neutral).
 * The card is not a link (Figma defines no action), so it is an `article`. The h3 level assumes a section with an
 * h2 heading. The parent sets the width and height (equal within a row).
 */
export function CardTeacher({ photo, name, role, subjects, items, tag, className, ...props }) {
  return (
    <article
      data-slot="card-teacher"
      className={cn(
        'flex flex-col overflow-clip rounded-2xl bg-card text-foreground shadow-sm',
        className,
      )}
      {...props}
    >
      {photo && (
        <img
          src={photo}
          alt=""
          width="960"
          height="640"
          loading="lazy"
          decoding="async"
          className="h-55.5 w-full shrink-0 object-cover"
        />
      )}
      <div className={cn('flex flex-col p-6', items ? 'gap-4' : 'gap-3')}>
        <div className="flex flex-col gap-1">
          <h3 className="text-subtitle font-semibold wrap-break-word">{name}</h3>
          {role && <p className="text-body-md">{role}</p>}
        </div>
        {subjects && <p className="text-body-sm">{subjects}</p>}
        {items && (
          <ul className="flex flex-col gap-2 text-body-sm">
            {items.map(({ icon, label }) => (
              <li key={label} className="flex items-center gap-1">
                <span className="flex size-6 shrink-0 items-center justify-center text-icon-brand">
                  <Icon src={icon} size={20} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        )}
        {tag && (
          <Badge variant="ghost" color="neutral" className="self-start">
            {tag}
          </Badge>
        )}
      </div>
    </article>
  )
}
