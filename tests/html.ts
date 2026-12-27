type Attributes = Record<string, string>

function parseAttributes(tag: string): Attributes {
  const attributes = tag.matchAll(/([\w:-]+)="([^"]*)"/g)
  return Object.fromEntries(
    Array.from(attributes, ([, name, value]) => [name.toLowerCase(), value]),
  )
}

/** The attributes of every element with this name. Enough for the regular HTML that React writes. */
export function findElements(html: string, name: string) {
  const tags = html.matchAll(new RegExp(`<${name}(?=[\\s>/])[^>]*>`, 'g'))
  return Array.from(tags, ([tag]) => parseAttributes(tag))
}

/** The content of every JSON-LD block, parsed. Throws when one is not valid JSON. */
export function findStructuredData(html: string) {
  const blocks = html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)
  return Array.from(blocks, ([, json]) => JSON.parse(json))
}
