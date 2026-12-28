// 사용 통계 전송 (이름·로그인 정보 없이, 브라우저마다 임의 번호만 사용)
const VID_KEY = 'ssam.vid'

function visitorId() {
  try {
    let v = localStorage.getItem(VID_KEY)
    if (!v) {
      v = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(36).padStart(2, '0')).join('')
      localStorage.setItem(VID_KEY, v)
    }
    return v
  } catch {
    return ''
  }
}

export function track(id: string, type: 'open' | 'launch') {
  const vid = visitorId()
  if (!vid || import.meta.env.DEV) return
  const body = JSON.stringify({ id, type, vid })
  try {
    if (!navigator.sendBeacon?.('/api/hit', body)) {
      void fetch('/api/hit', { method: 'POST', body, keepalive: true }).catch(() => {})
    }
  } catch {
    /* 통계 실패는 무시 */
  }
}
