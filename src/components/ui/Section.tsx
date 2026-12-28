import { useId, type ReactNode } from 'react'

/** Shows a titled part of a page. The title also names the region for screen readers. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId}>
      <h2 id={titleId} className="mb-2 font-medium">
        {title}
      </h2>
      {children}
    </section>
  )
}
