
import type { SurveyResponse } from '../types/survey'

const STORAGE_KEY = 'survey-responses'

/**
 * 回答データを取得する
 */
export function getResponses(): SurveyResponse[] {
  const json = localStorage.getItem(STORAGE_KEY)

  if (!json) {
    return []
  }

  return JSON.parse(json) as SurveyResponse[]
}

/**
 * 回答データを保存する
 */
export function saveResponse(response: SurveyResponse): void {
  const responses = getResponses()

  responses.push(response)

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(responses)
  )
}
