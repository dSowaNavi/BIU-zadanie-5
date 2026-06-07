'use client'

import { Formik, Form, Field } from 'formik'
import * as Yup from 'yup'
import { useRouter } from 'next/navigation'

import { useFilmDispatch } from '../../../context/FilmContext'

const validationSchema = Yup.object({
  title: Yup.string().min(2).required('Required'),
  year: Yup.number()
    .min(1888)
    .max(2030)
    .required('Required'),
  genre: Yup.string().required('Required'),
})

export default function AddFilmPage() {
  const router = useRouter()
  const dispatch = useFilmDispatch()

  async function handleAddTask(values, { resetForm }) {
    try {
      const response = await fetch('/api/filmy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: values.title,
          year: Number(values.year),
          genre: values.genre,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()

        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            message:
              errorData.error || 'Błąd dodawania filmu',
            type: 'error',
          },
        })

        return
      }

      const newFilm = await response.json()

      // 1. ADD_FILM do reducera
      dispatch({
        type: 'ADD_FILM',
        payload: newFilm,
      })

      // 2. SUCCESS notification
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          message: 'Film został dodany',
          type: 'success',
        },
      })

      resetForm()
      router.push('/filmy')
    } catch (err) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          message: {'error' : err},
          type: 'error',
        },
      })
    }
  }

   return (
  <div>
    <h1>Dodaj film</h1>

    <Formik
      initialValues={{
        title: '',
        year: 1888,
        genre: '',
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => handleAddTask(values)}
    >
      {({ errors, touched }) => (
        <Form >
          <div>
            <Field
              name="title"
              placeholder="Title"
            />

            {touched.title && errors.title && (
              <p>{errors.title}</p>
            )}
          </div>

          <div>
            <Field
              name="year"
              type="number"
              placeholder="Year"
            />

            {touched.year && errors.year && (
              <p>{errors.year}</p>
            )}
          </div>

          <div>
            <Field
              name="genre"
              placeholder="Genre"
            />

            {touched.genre && errors.genre && (
              <p>{errors.genre}</p>
            )}
          </div>

          <button type="submit">
            Add Film
          </button>
        </Form>
      )}
    </Formik>
  </div>
  )
}