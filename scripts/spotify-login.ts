import { randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'

const ENV_FILE = '.env'
const PORT = 8888
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`
const SCOPES = 'user-read-playback-state user-read-recently-played'

type Tokens = { access_token: string; refresh_token?: string }

function readVariable(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is empty. Fill it in in ${ENV_FILE} first.`)
  return value
}

function createLoginUrl(clientId: string, state: string) {
  const url = new URL('https://accounts.spotify.com/authorize')
  url.search = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
  }).toString()
  return url.href
}

/** Waits for Spotify to send the browser back with a code. Rejects when access is not approved. */
function waitForCode(state: string) {
  return new Promise<string>((resolve, reject) => {
    const server = createServer((request, response) => {
      const { pathname, searchParams } = new URL(request.url ?? '/', REDIRECT_URI)
      if (pathname !== '/callback' || searchParams.get('state') !== state) {
        response.writeHead(404).end()
        return
      }

      const code = searchParams.get('code')
      response.end(code ? 'Done. You can close this tab.' : 'Access was not approved.')
      server.close()
      if (code) resolve(code)
      else reject(new Error('Access was not approved.'))
    })

    server.on('error', reject)
    server.listen(PORT, '127.0.0.1')
  })
}

async function requestTokens(authorization: string, body: Record<string, string>) {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: authorization },
    body: new URLSearchParams(body),
  })
  if (!response.ok) throw new Error(`Spotify answered ${response.status}. Check the ID and secret.`)
  return (await response.json()) as Tokens
}

/** Writes the token to `.env` and never to the screen. */
async function saveRefreshToken(token: string) {
  const name = 'SPOTIFY_REFRESH_TOKEN'
  const lines = (await readFile(ENV_FILE, 'utf8')).trimEnd().split('\n')
  const others = lines.filter((line) => !line.startsWith(`${name}=`))
  await writeFile(ENV_FILE, `${[...others, `${name}=${token}`].join('\n')}\n`)
}

/**
 * Uses the token once, and warns when Spotify replaces it with a new one. The site cannot save a
 * new token, so it needs one that keeps working after use.
 */
async function checkReuse(authorization: string, refreshToken: string) {
  const { refresh_token } = await requestTokens(authorization, {
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  })
  if (!refresh_token || refresh_token === refreshToken) return

  await saveRefreshToken(refresh_token)
  console.warn('Warning: Spotify replaces this token on every use, so the site would lose access.')
}

const clientId = readVariable('SPOTIFY_CLIENT_ID')
const clientSecret = readVariable('SPOTIFY_CLIENT_SECRET')
const authorization = `Basic ${btoa(`${clientId}:${clientSecret}`)}`
const state = randomUUID()

console.log(`Open this link and approve access:\n\n${createLoginUrl(clientId, state)}\n`)
const code = await waitForCode(state)
const { refresh_token } = await requestTokens(authorization, {
  grant_type: 'authorization_code',
  code,
  redirect_uri: REDIRECT_URI,
})
if (!refresh_token) throw new Error('Spotify did not send a refresh token.')

await saveRefreshToken(refresh_token)
await checkReuse(authorization, refresh_token)
console.log(`Saved the refresh token in ${ENV_FILE}. It works for 6 months.`)
