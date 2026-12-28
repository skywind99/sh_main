// 통계 조회 (선생님 전용): 헤더 x-stats-password 가 STATS_PASSWORD 와 같아야 한다.

// Upstash Redis REST 호출 (패키지 없이 fetch만 사용)
// Vercel Storage에서 Upstash Redis를 연결하면 아래 환경 변수가 자동으로 들어온다.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''

const redisReady = () => URL_ !== '' && TOKEN !== ''

type Cmd = (string | number)[]

async function pipeline(cmds: Cmd[]): Promise<unknown[]> {
  const res = await fetch(`${URL_}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  })
  if (!res.ok) throw new Error(`redis ${res.status}`)
  const out = (await res.json()) as { result?: unknown; error?: string }[]
  return out.map((r) => r.result ?? null)
}

// 한국 시간 기준 날짜 (YYYY-MM-DD). n일 전도 구할 수 있다.
function kstDay(daysAgo = 0) {
  return new Date(Date.now() + 9 * 3600_000 - daysAgo * 86400_000).toISOString().slice(0, 10)
}

const TYPES = ['open', 'launch'] as const

type Counts = Record<string, number>

function toCounts(raw: unknown): Counts {
  const out: Counts = {}
  if (Array.isArray(raw)) for (let i = 0; i + 1 < raw.length; i += 2) out[String(raw[i])] = Number(raw[i + 1])
  return out
}

function add(into: Counts, from: Counts) {
  for (const [k, v] of Object.entries(from)) into[k] = (into[k] ?? 0) + v
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export async function GET(request: Request) {
  const pw = process.env.STATS_PASSWORD
  if (!pw) return json({ error: 'STATS_PASSWORD가 설정되지 않았어요.' }, 503)
  if (request.headers.get('x-stats-password') !== pw) return json({ error: '비밀번호가 맞지 않아요.' }, 401)
  if (!redisReady()) return json({ error: 'Upstash Redis가 연결되지 않았어요.' }, 503)

  const days = Array.from({ length: 30 }, (_, i) => kstDay(i))
  const cmds = [
    ...TYPES.map((t) => ['HGETALL', `total:${t}`]),
    ...days.flatMap((d) => TYPES.map((t) => ['HGETALL', `d:${d}:${t}`])),
  ]
  const res = await pipeline(cmds)

  const result: Record<string, { total: Counts; d7: Counts; d30: Counts }> = {}
  TYPES.forEach((t, ti) => {
    const d7: Counts = {}
    const d30: Counts = {}
    days.forEach((_, di) => {
      const c = toCounts(res[TYPES.length + di * TYPES.length + ti])
      add(d30, c)
      if (di < 7) add(d7, c)
    })
    result[t] = { total: toCounts(res[ti]), d7, d30 }
  })
  return json(result)
}
