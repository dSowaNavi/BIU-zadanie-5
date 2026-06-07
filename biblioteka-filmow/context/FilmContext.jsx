'use client'

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from 'react'

import {
  filmReducer,
  initialFilmState,
} from '../reducers/filmReducer'

const FilmStateContext = createContext(undefined)
const FilmDispatchContext = createContext(undefined)

export function FilmProvider({ children }) {
  const [state, dispatch] = useReducer(
    filmReducer,
    initialFilmState
  )

  useEffect(() => {
    let cancelled = false

    async function loadFilms() {
      dispatch({ type: 'FETCH_START' })

      try {
        const response = await fetch('/api/filmy')

        if (!response.ok) {
          throw new Error('Failed to fetch films')
        }

        const data = await response.json()

        if (!cancelled) {
          dispatch({
            type: 'FETCH_SUCCESS',
            payload: data,
          })
        }
      } catch (error) {
        if (!cancelled) {
          dispatch({
            type: 'FETCH_ERROR',
            payload:
              error instanceof Error
                ? error.message
                : 'Unknown error',
          })
        }
      }
    }

    loadFilms()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <FilmStateContext.Provider value={state}>
      <FilmDispatchContext.Provider value={dispatch}>
        {children}
      </FilmDispatchContext.Provider>
    </FilmStateContext.Provider>
  )
}

export function useFilmState() {
  const context = useContext(FilmStateContext)

  if (context === undefined) {
    throw new Error(
      'useFilmState must be used inside FilmProvider'
    )
  }

  return context
}

export function useFilmDispatch() {
  const context = useContext(FilmDispatchContext)

  if (context === undefined) {
    throw new Error(
      'useFilmDispatch must be used inside FilmProvider'
    )
  }

  return context
}