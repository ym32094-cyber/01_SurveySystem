
type ValidationValues = {
  lastName: string
  firstName: string
  postalCode: string
  address1: string
  address2: string
  phone: string
  email: string
  satisfaction: string
  impression: string
  receipt: File | null
}

export function validateSurvey(values: ValidationValues) {
  const errors: Record<string, string> = {}

  // 必須項目
  if (!values.lastName.trim()) {
    errors.lastName = '姓を入力してください'
  }

  if (!values.firstName.trim()) {
    errors.firstName = '名を入力してください'
  }

  if (!values.address1.trim()) {
    errors.address1 = '住所1を入力してください'
  }

  if (!values.address2.trim()) {
    errors.address2 = '住所2を入力してください'
  }

  // 郵便番号：半角数字7桁
  if (!/^\d{7}$/.test(values.postalCode)) {
    errors.postalCode = '郵便番号は半角数字7桁で入力してください'
  }

  // 電話番号：半角数字10～11桁
  if (!/^\d{10,11}$/.test(values.phone)) {
    errors.phone = '電話番号は半角数字10～11桁で入力してください'
  }

  // メールアドレス
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = '正しいメールアドレスを入力してください'
  }

  // 満足度
  if (!values.satisfaction) {
    errors.satisfaction = '満足度を選択してください'
  }

  // 感想：50文字以内
  if (values.impression.length > 50) {
    errors.impression = '感想は50文字以内で入力してください'
  }

  // レシート
  if (!values.receipt) {
    errors.receipt = 'レシート画像を添付してください'
  }

  return errors
}
