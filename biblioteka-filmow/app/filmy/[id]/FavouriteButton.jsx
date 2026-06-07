'use client'

import {
  useFilmState,
  useFilmDispatch,
} from '../../../context/FilmContext'

export default function FavoriteButton({ filmId }) {
  const state = useFilmState()
  const dispatch = useFilmDispatch()

  const isFavorite = state.favorites.includes(filmId)

  const handleClick = () => {
    dispatch({
      type: 'TOGGLE_FAVORITE',
      payload: filmId,
    })

    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        message: isFavorite
          ? 'Removed from Favourites'
          : 'Added to favourites',
        type: 'info',
      },
    })
  }

  return (
    <button onClick={handleClick}>
      {isFavorite
        ? 'Removed from Favourites'
          : 'Added to favourites'
      }
    </button>
  )
}