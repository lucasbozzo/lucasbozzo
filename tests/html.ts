type Attributes = Record<string, string>

function parseAttributes(tag: string): Attributes {
  const attributes = tag.matchAll(/([\w:-]+)="([^"]*)"/g)
  return Object.fromEntries(
    Array.from(attributes, ([, name, value]) => [name.toLowerCase(), value]),
  )
}

/**
 * Finds every element with this name and returns its attributes. Only reads the regular HTML that
 * React writes.
 */
export function findElements(html: string, name: string) {
  const tags = html.matchAll(new RegExp(`<${name}(?=[\\s>/])[^>]*>`, 'g'))
  return Array.from(tags, ([tag]) => parseAttributes(tag))
}

/**
 * Returns the content of every JSON-LD block, parsed.
 * @throws When a block is not valid JSON.
 */
export function findStructuredData(html: string) {
  const blocks = html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)
  return Array.from(blocks, ([, json]) => JSON.parse(json))
}
