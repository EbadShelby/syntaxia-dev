import { ref } from 'vue'

export const GITHUB_REPO = 'EbadShelby/syntaxia-dev'
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`
const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}`

const CACHE_KEY = `syntaxia:github-stars:${GITHUB_REPO}`
const CACHE_TTL_MS = 15 * 60 * 1000

interface CachedStars {
  count: number
  fetchedAt: number
}

function readCache(): CachedStars | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CachedStars>
    if (
      typeof parsed.count === 'number' &&
      Number.isFinite(parsed.count) &&
      parsed.count >= 0 &&
      typeof parsed.fetchedAt === 'number' &&
      Number.isFinite(parsed.fetchedAt)
    ) {
      return { count: parsed.count, fetchedAt: parsed.fetchedAt }
    }
  } catch {
    /* storage unavailable or malformed */
  }
  return null
}

function writeCache(entry: CachedStars) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry))
  } catch {
    /* storage unavailable; state lasts for this session only */
  }
}

const initialCache = readCache()

// Module-level so HomeView and AppHeader share state without refetching or flickering on navigation.
const starCount = ref<number | null>(initialCache?.count ?? null)
let lastFetchedAt = initialCache?.fetchedAt ?? 0
let inFlight: Promise<void> | null = null

export function formatStarCount(count: number): string {
  if (count < 1000) return String(count)
  if (count < 100_000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`
  }
  return `${Math.round(count / 1000)}k`
}

export function fetchGitHubStars(): Promise<void> {
  if (starCount.value !== null && Date.now() - lastFetchedAt < CACHE_TTL_MS) {
    return Promise.resolve()
  }
  if (inFlight) return inFlight

  inFlight = (async () => {
    try {
      const response = await fetch(GITHUB_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      })
      if (!response.ok) return

      const data = (await response.json()) as { stargazers_count?: unknown }
      if (
        typeof data.stargazers_count === 'number' &&
        Number.isFinite(data.stargazers_count) &&
        data.stargazers_count >= 0
      ) {
        starCount.value = data.stargazers_count
        lastFetchedAt = Date.now()
        writeCache({ count: data.stargazers_count, fetchedAt: lastFetchedAt })
      }
    } catch {
      /* keep cached value (if any) or fall back cleanly without count */
    } finally {
      inFlight = null
    }
  })()

  return inFlight
}

export function useGitHubStars() {
  return { starCount, fetchGitHubStars }
}
