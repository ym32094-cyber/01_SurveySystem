
type ConfirmPageProps = {
  personalInfo: {
    lastName: string
    firstName: string
    postalCode: string
    address1: string
    address2: string
    building: string
    phone: string
    email: string
  }
  survey: {
    gender: '' | '男性' | '女性' | '回答しない'
    satisfaction: '' | '満足' | '普通' | '不満'
    impression: string
  }
  receipt: File | null
  onBack: () => void
  onSubmit: () => void
}

function ConfirmPage({
  personalInfo,
  survey,
  receipt,
  onBack,
  onSubmit,
}: ConfirmPageProps) {
  return (
    <main>
      <h1>入力内容の確認</h1>

      <p>姓：{personalInfo.lastName}</p>
      <p>名：{personalInfo.firstName}</p>
      <p>郵便番号：{personalInfo.postalCode}</p>
      <p>
        住所：{personalInfo.address1} {personalInfo.address2}
      </p>
      <p>建物名：{personalInfo.building}</p>
      <p>電話番号：{personalInfo.phone}</p>
      <p>メール：{personalInfo.email}</p>

      <hr />

      <p>性別：{survey.gender || '未回答'}</p>
      <p>満足度：{survey.satisfaction}</p>
      <p>感想：{survey.impression}</p>

      <hr />

      <p>レシート：{receipt?.name ?? '未添付'}</p>

      <button type="button" onClick={onBack}>
        入力画面へ戻る
      </button>

      <button type="button" onClick={onSubmit}>
        送信
      </button>
    </main>
  )
}

export default ConfirmPage
