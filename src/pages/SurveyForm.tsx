import { useState } from 'react'

import {
  sendThankYouEmail,
  sendAdminNotification,
} from '../services/emailService'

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

	const handleSave = async () => {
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

		// ① アンケート回答を保存
		saveResponse(response)

		// メール本文に渡す共通データ
		const emailParams = {
		email: response.email,
		name: `${response.lastName} ${response.firstName}`,
		created_at: response.createdAt,
		satisfaction: response.satisfaction,
		}

		// 管理者の送信先
		const adminEmailParams = {
		admin_email: 'ym32094@gmail.com',
		email: response.email,
		name: `${response.lastName} ${response.firstName}`,
		created_at: response.createdAt,
		satisfaction: response.satisfaction,
		}

		let userMailSent = true
		let adminMailSent = true

		// ③ 回答者へお礼メール
		try {
			await sendThankYouEmail(emailParams)
		} catch (error) {
			console.error('回答者メール送信エラー:', error)
			userMailSent = false
		}

		// ④ 管理者へ通知メール
		try {
			await sendAdminNotification(adminEmailParams)
		} catch (error) {
			console.error('管理者メール送信エラー:', error)
			adminMailSent = false
		}

		// ⑤ 完了画面へ
		if (!userMailSent && !adminMailSent) {
			alert('回答者・管理者の両方へのメール送信に失敗しました。')
		} else if (!userMailSent) {
			alert('回答者へのメール送信に失敗しました。')
		} else if (!adminMailSent) {
			alert('管理者へのメール送信に失敗しました。')
		} else {
			alert('回答者・管理者の両方へメールを送信しました！')
		}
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