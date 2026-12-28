// 사용 기록: 소개 창 열기(open) / 실행 버튼(launch)
// 같은 사람(vid)이 같은 도구를 하루에 여러 번 눌러도 1회로 센다.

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

const ID = /^[a-z0-9-]{1,40}$/
const VID = /^[a-z0-9]{8,40}$/

export async function POST(request: Request) {
  if (!redisReady()) return new Response(null, { status: 204 })
  let body: { id?: string; type?: string; vid?: string }
  try {
    body = JSON.parse(await request.text())
  } catch {
    return new Response(null, { status: 400 })
  }
  const { id = '', type = '', vid = '' } = body
  if (!ID.test(id) || !VID.test(vid) || !(TYPES as readonly string[]).includes(type)) {
    return new Response(null, { status: 400 })
  }

  const day = kstDay()
  const [first] = await pipeline([['SET', `seen:${day}:${type}:${id}:${vid}`, 1, 'NX', 'EX', 172800]])
  if (first === 'OK') {
    await pipeline([
      ['HINCRBY', `total:${type}`, id, 1],
      ['HINCRBY', `d:${day}:${type}`, id, 1],
      ['EXPIRE', `d:${day}:${type}`, 40 * 86400],
    ])
  }
  return new Response(null, { status: 204 })
}
