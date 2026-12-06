
import { useState } from 'react'

import PersonalInfo from '../components/PersonalInfo'
import SurveyQuestions from '../components/SurveyQuestions'
import ReceiptUpload from '../components/ReceiptUpload'
import { validateSurvey } from '../services/surveyValidation'

import { saveResponse } from '../services/surveyStorage'
import type { SurveyResponse } from '../types/survey'
import CompletePage from './CompletePage'
import ConfirmPage from './ConfirmPage'

function SurveyForm() {
  const [personalInfo, setPersonalInfo] = useState({
    lastName: '',
    firstName: '',
    postalCode: '',
    address1: '',
    address2: '',
    building: '',
    phone: '',
    email: '',
  })

const [survey, setSurvey] = useState({
  gender: '' as '' | '男性' | '女性' | '回答しない',
  satisfaction: '' as '' | '満足' | '普通' | '不満',
  impression: '',
})

  const [receipt, setReceipt] = useState<File | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isConfirming, setIsConfirming] = useState(false)
const [isComplete, setIsComplete] = useState(false)
  const handlePersonalInfoChange = (field: string, value: string) => {
    setPersonalInfo((prev) => ({
      ...prev,
      [field]: value,
    }))

    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSurveyChange = (field: string, value: string) => {
    setSurvey((prev) => ({
      ...prev,
      [field]: value,
    }))

    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleReceiptChange = (file: File | null) => {
    setReceipt(file)

    setErrors((prev) => {
      const next = { ...prev }
      delete next.receipt
      return next
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationErrors = validateSurvey({
      ...personalInfo,
      ...survey,
      receipt,
    })

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsConfirming(true)
  }

  const handleSave = () => {
    if (!receipt) return

    const response: SurveyResponse = {
      id: crypto.randomUUID(),
      ...personalInfo,
      gender: survey.gender,
      satisfaction: survey.satisfaction as '満足' | '普通' | '不満',
      impression: survey.impression,
      receipt: {
        fileName: receipt.name,
      },
      createdAt: new Date().toISOString(),
    }

    saveResponse(response)
	setIsComplete(true)
  }

    return (
    <>
      {isComplete ? (
        <CompletePage
          onTop={() => {
            setIsComplete(false)
            setIsConfirming(false)
          }}
        />
      ) : isConfirming ? (
        <ConfirmPage
          personalInfo={personalInfo}
          survey={survey}
          receipt={receipt}
          onBack={() => setIsConfirming(false)}
          onSubmit={handleSave}
        />
      ) : (
        <main>
          <h1>Amino Care Shampoo</h1>

          <p>
            ご購入ありがとうございました。
            今後の製品改良のため、アンケートにご協力ください。
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <PersonalInfo
              values={personalInfo}
              onChange={handlePersonalInfoChange}
              errors={errors}
            />

            <SurveyQuestions
              values={survey}
              onChange={handleSurveyChange}
              errors={errors}
            />

            <ReceiptUpload
              file={receipt}
              onChange={handleReceiptChange}
              errors={errors}
            />

            <button type="submit">確認</button>
          </form>
        </main>
      )}
    </>
  )
}

export default SurveyForm