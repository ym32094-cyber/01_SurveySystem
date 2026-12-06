
import { getResponses } from './surveyStorage'

// CSV出力
export function downloadSurveyCsv(): void {
  const responses = getResponses()

  if (responses.length === 0) {
    alert('出力するアンケートデータがありません。')
    return
  }

  // CSVのヘッダー
  const headers = [
    '回答ID',
    '姓',
    '名',
    '郵便番号',
    '住所1',
    '住所2',
    '建物名',
    '電話番号',
    'メールアドレス',
    '性別',
    '満足度',
    '感想',
    'レシートファイル名',
    '回答日時',
  ]

  // CSVの各行を作成
  const rows = responses.map((response) => [
    response.id,
    response.lastName,
    response.firstName,
    response.postalCode,
    response.address1,
    response.address2,
    response.building,
    response.phone,
    response.email,
    response.gender,
    response.satisfaction,
    response.impression,
    response.receipt.fileName,
    response.createdAt,
  ])

  // CSV形式に変換
  const csv = [
    headers,
    ...rows,
  ]
    .map((row) =>
      row
        .map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\r\n')

  // Excelで日本語を扱いやすいようUTF-8 BOMを付ける
  const bom = '\uFEFF'
  const blob = new Blob([bom + csv], {
    type: 'text/csv;charset=utf-8;',
  })

  // ダウンロード
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'survey-responses.csv'
  link.click()

  URL.revokeObjectURL(url)
}
