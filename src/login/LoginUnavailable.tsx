import './LoginUnavailable.css'
import { useEffect } from 'react'

const unavailableTitle = 'ورود | نشانی نامعتبر'

type LoginUnavailableProps = {
  message: string
}

export function LoginUnavailable({ message }: LoginUnavailableProps) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = unavailableTitle
    document.body.classList.remove('loading')
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="login-unavailable">
      <h1>این نشانی ورود نیست</h1>
      <p>{message}</p>
    </main>
  )
}
