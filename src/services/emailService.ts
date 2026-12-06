import emailjs from '@emailjs/browser'

// 回答者
type EmailParams = {
  email: string
  name: string
  created_at: string
  satisfaction: string
}

// 管理者
type AdminEmailParams = {
  admin_email: string
  email: string
  name: string
  created_at: string
  satisfaction: string
}

// 回答者へ受付完了メールを送信する
export async function sendThankYouEmail(
  params: EmailParams
): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJSの設定情報が不足しています。')
  }

  await emailjs.send(
    serviceId,
    templateId,
    params,
    { publicKey }
  )
}


// 管理者へ新着回答通知メールを送信する
export async function sendAdminNotification(
  params: AdminEmailParams
): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJSの設定情報が不足しています。')
  }

  await emailjs.send(
    serviceId,
    templateId,
    params,
    { publicKey }
  )
}
