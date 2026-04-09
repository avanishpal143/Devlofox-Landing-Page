import { useState, useCallback } from 'react'

export function useToast() {
  const [msg, setMsg] = useState('')
  const [visible, setVisible] = useState(false)

  const showToast = useCallback((message) => {
    setMsg(message)
    setVisible(true)
    setTimeout(() => setVisible(false), 3500)
  }, [])

  return { msg, visible, showToast }
}
