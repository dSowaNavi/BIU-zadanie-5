'use client'

import { useEffect } from 'react'
import {
  useFilmState,
  useFilmDispatch,
} from '../context/FilmContext'

export default function Notifications() {
  const state = useFilmState()
  const dispatch = useFilmDispatch()

  useEffect(() => {
    if (state.notifications.length === 0) return

    const timers = state.notifications.map((n) =>
      setTimeout(() => {
        dispatch({
          type: 'DISMISS_NOTIFICATION',
          payload: n.id,
        })
      }, 3000)
    )

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [state.notifications, dispatch])

  if (state.notifications.length === 0) return null

  return (
    <div>
      {state.notifications.map((n) => (
        <div key={n.id}>
          <span>
            [{n.type.toUpperCase()}] {n.message}
          </span>

          <button
            onClick={() =>
              dispatch({
                type: 'DISMISS_NOTIFICATION',
                payload: n.id,
              })
            }
          >
            x
          </button>
        </div>
      ))}
    </div>
  )
}