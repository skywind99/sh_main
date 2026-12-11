import qrcode from 'qrcode-generator'
import { Check, Copy, Share2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

interface Props {
  onClose: () => void
}

// 사이트 주소를 QR · 링크 복사 · 기기 공유로 나눈다 (교무회의 화면, 메신저용)
// 열 때마다 새로 마운트되므로 '복사됨' 상태가 자동으로 초기화된다
export function ShareDialog({ onClose }: Props) {
  const url = typeof window === 'undefined' ? '' : window.location.origin + '/'
  const [copied, setCopied] = useState(false)

  const qr = useMemo(() => {
    const q = qrcode(0, 'M')
    q.addData(url)
    q.make()
    return q.createDataURL(8, 2)
  }, [url])

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      /* 복사 실패 시 주소를 직접 선택할 수 있게 둔다 */
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="사이트 공유"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xs rounded-[var(--radius-card)] border border-line-2 bg-surface p-6 text-center shadow-[var(--shadow-card-hover)]"
      >
        <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-lg p-1.5 text-ink-3 hover:bg-white/5 hover:text-ink light:hover:bg-black/5" aria-label="닫기">
          <X className="size-4" />
        </button>
        <h2 className="text-[17px] font-semibold">SSam Studio 공유</h2>
        <p className="mt-1 text-[13px] text-ink-2">휴대폰 카메라로 찍으면 바로 열려요.</p>
        <img src={qr} alt="사이트 주소 QR 코드" className="mx-auto mt-5 size-48 rounded-xl bg-white p-1" />
        <p className="mt-4 select-all break-all text-[12px] text-ink-3">{url}</p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-brand-500 text-[14px] font-semibold text-white transition hover:bg-brand-400"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? '복사됨' : '링크 복사'}
          </button>
          {'share' in navigator && (
            <button
              type="button"
              onClick={() => navigator.share({ title: 'SSam Studio', url }).catch(() => {})}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-line-2 px-3 text-[14px] text-ink-2 transition hover:text-ink"
              aria-label="다른 앱으로 공유"
            >
              <Share2 className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
