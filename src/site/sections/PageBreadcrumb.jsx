import { Breadcrumb } from '@/components/ui/breadcrumb.jsx'

/**
 * Pasek okruszków nad treścią podstrony (każda podstrona poza stroną główną); `items` jak w Breadcrumb.
 * Odstępy (pt-20 nad paskiem, 32 / 56 px pod nim) są stąd, więc pierwsza sekcja pod nim nie ma już
 * górnego paddingu (pt-0).
 */
export default function PageBreadcrumb({ items }) {
  return (
    <div className="section-gutter flex flex-col items-center pt-20 pb-8 lg:pb-14">
      <div className="section-container">
        <Breadcrumb items={items} />
      </div>
    </div>
  )
}
