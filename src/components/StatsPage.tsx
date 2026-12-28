import { ArrowLeft, Lock } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import programsJson from '../data/programs.json'
import type { Program } from '../types'

const PROGRAMS = programsJson as Program[]
type Counts = Record<string, number>
type Block = { total: Counts; d7: Counts; d30: Counts }
type Stats = { open: Block; launch: Block }

const PW_KEY = 'ssam.statsPw'

export function StatsPage() {
  const [pw, setPw] = useState(() => sessionStorage.getItem(PW_KEY) ?? '')
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async (password: string) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/stats', { headers: { 'x-stats-password': password } })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? '불러오지 못했어요.')
      sessionStorage.setItem(PW_KEY, password)
      setStats(data as Stats)
    } catch (e) {
      sessionStorage.removeItem(PW_KEY)
      setError(e instanceof Error ? e.message : '불러오지 못했어요.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (pw) void load(pw)
    // 처음 한 번만 저장된 비밀번호로 시도
  }, [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (pw) void load(pw)
  }

  const rows = stats
    ? PROGRAMS.map((p) => ({
        p,
        l7: stats.launch.d7[p.id] ?? 0,
        l30: stats.launch.d30[p.id] ?? 0,
        lt: stats.launch.total[p.id] ?? 0,
        ot: stats.open.total[p.id] ?? 0,
      })).sort((a, b) => b.l30 - a.l30 || b.lt - a.lt || b.ot - a.ot)
    : []

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <a href="/" className="inline-flex items-center gap-1.5 text-[14px] text-ink-2 hover:text-ink">
          <ArrowLeft className="size-4" /> 대시보드로
        </a>
        <h1 className="mt-4 text-[26px] font-bold tracking-tight">사용 통계</h1>
        <p className="mt-1 text-[14px] text-ink-2">같은 사람이 같은 도구를 하루에 여러 번 눌러도 1회로 셉니다. (한국 시간 기준)</p>

        {!stats && (
          <form onSubmit={submit} className="mt-6 flex max-w-sm gap-2">
            <div className="relative flex-1">
              <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="통계 비밀번호"
                autoFocus
                className="h-11 w-full rounded-[var(--radius-control)] border border-line-2 bg-surface pl-9 pr-3 text-[15px] outline-none focus:border-brand-400"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-11 rounded-[var(--radius-control)] bg-brand-500 px-4 text-[15px] font-semibold text-white hover:bg-brand-400 disabled:opacity-60"
            >
              {loading ? '확인 중…' : '보기'}
            </button>
          </form>
        )}
        {error && <p className="mt-3 text-[14px] text-red-400">{error}</p>}

        {stats && (
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
            <table className="w-full min-w-[520px] text-[14px]">
              <thead className="border-b border-line text-ink-3">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">도구</th>
                  <th className="px-3 py-3 text-right font-medium">실행 7일</th>
                  <th className="px-3 py-3 text-right font-medium">실행 30일</th>
                  <th className="px-3 py-3 text-right font-medium">실행 누적</th>
                  <th className="px-4 py-3 text-right font-medium">소개 열람 누적</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ p, l7, l30, lt, ot }) => (
                  <tr key={p.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5">{p.name}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{l7}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{l30}</td>
                    <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{lt}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-ink-2">{ot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
