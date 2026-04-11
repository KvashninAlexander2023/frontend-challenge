import { isAxiosError } from 'axios'
import type { ErrorResponse } from '../types'

export const errorHandler = (
  error: unknown,
  setError?: (field: string, error: { message: string }) => void
) => {
  const basicErrorMessage = 'Something went wrong'

  if (isAxiosError(error)) {
    if (error.code === 'ERR_CANCELED') {
      return
    }

    let errorData
    let errorText

    if (error.response) {
      errorData = error.response?.data as ErrorResponse

      if (Array.isArray(errorData.messages)) {
        errorText =
          errorData.messages.length > 0
            ? errorData.messages[0].message
            : error.message
        if (setError) {
          errorData.messages.forEach(({ field, message }) => {
            setError(field, { message })
          })
        }
      } else {
        errorText = errorData.messages
      }
    } else {
      errorText = error.message
    }
    console.error(errorText ?? basicErrorMessage)
    return
  }
  if (error instanceof Error) {
    console.error(error.message)
    return
  }
  console.error(basicErrorMessage)
  return
}
