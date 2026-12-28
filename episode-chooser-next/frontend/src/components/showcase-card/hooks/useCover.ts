import { useState, useEffect } from 'react'
import { loadCover } from '@/integrations/steam'
export function useCover(url: string) {
  const [image, setImage] = useState({ url: '', src: '', failed: false })
  useEffect(() => {
    if (!/^https?:\/\//i.test(url)) return
    const controller = new AbortController()
    let source = ''
    loadCover(url, controller.signal)
      .then((src) => {
        if (controller.signal.aborted) {
          if (src.startsWith('blob:')) URL.revokeObjectURL(src)
          return
        }
        source = src
        setImage({ url, src, failed: false })
      })
      .catch(() => {
        if (!controller.signal.aborted) setImage({ url, src: '', failed: true })
      })
    return () => {
      controller.abort()
      if (source.startsWith('blob:')) URL.revokeObjectURL(source)
    }
  }, [url])
  return {
    src: image.url === url ? image.src : '',
    failed: image.url === url && image.failed,
    onError: () => setImage({ url, src: '', failed: true }),
  }
}
