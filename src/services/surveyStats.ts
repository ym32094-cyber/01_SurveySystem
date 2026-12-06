import { getResponses } from './surveyStorage'

// アンケート回答を集計する
export function getSurveyStats() {
  const responses = getResponses()

  const total = responses.length

  const satisfied = responses.filter(
    (response) => response.satisfaction === '満足'
  ).length

  const neutral = responses.filter(
    (response) => response.satisfaction === '普通'
  ).length

  const dissatisfied = responses.filter(
    (response) => response.satisfaction === '不満'
  ).length

  return {
    total,
    satisfied,
    neutral,
    dissatisfied,
  }
}