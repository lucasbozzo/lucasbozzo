import { ExternalLink } from '#/components/ui/Link'
import { m } from '#/paraglide/messages'

export function Bio() {
  return (
    <div className="space-y-6">
      <p className="text-2xl">
        {m.bio_greeting()}{' '}
        <ExternalLink href="https://www.linkedin.com/in/lucas-bozzo/">Lucas</ExternalLink>,{' '}
        {m.bio_role()} <ExternalLink href="https://www.landytech.com">Landytech</ExternalLink>.{' '}
        {m.bio_craft()}
      </p>
      <p>{m.bio_places()}</p>
      <p>{m.bio_clocks()}</p>
    </div>
  )
}
