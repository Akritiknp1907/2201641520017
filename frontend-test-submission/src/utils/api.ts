import { logEvent } from '../../../logging-middleware/src/logger'

export async function shortenUrl(longUrl: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 600))
  if (!/^https?:\/\/.+\..+/.test(longUrl)) {
    void logEvent('warn', 'api', 'Invalid URL format provided')
    throw new Error('Invalid URL format')
  }
  const slug = Math.random().toString(36).substring(2, 10)
  const shortUrl = `https://short.ly/${slug}`
  void logEvent('debug', 'api', `Generated short URL: ${shortUrl}`)
  return shortUrl
}
