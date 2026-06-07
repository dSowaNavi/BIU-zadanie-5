'use client'

import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import Link from 'next/link'
import {useFilmState , useFilmDispatch} from '../../context/FilmContext'


export default function FilmsPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const state = useFilmState()
  const dispatch = useFilmDispatch()

  const searchRef = useRef(null)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  const filteredFilms = useMemo(() => {
    return state.films.filter((film) =>
      film.title
        ?.toLowerCase()
        .includes(state.query.toLowerCase())
    )
  }, [state.films, state.query])


  return (
    <div>
      <h1>Movie List</h1>

      <div>
        <button
          onClick={() => setRefreshKey((prev) => prev + 1)}
        >
          RefreshKey
        </button>

      </div>

       <input
        ref={searchRef}
        type="text"
        placeholder="Szukaj filmu..."
        value={state.query}
        onChange={(e) =>
          dispatch({
            type: 'SET_QUERY',
            payload: e.target.value,
          })
        }
      />

{state.loading && <p>Loading...</p>}

{state.error && <p>{state.error}</p>}

    <ul>
        {filteredFilms.map((film) => (
          <li key={film.id}>
            <Link href={`/filmy/${film.id}`}>
              {film.title} ({film.year})
            </Link>

            {state.favorites.includes(film.id) && (
              <span> *</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}