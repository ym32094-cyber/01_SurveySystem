
export type SurveyResponse = {
  id: string
  lastName: string
  firstName: string
  postalCode: string
  address1: string
  address2: string
  building: string
  phone: string
  email: string
  gender: '' | '男性' | '女性' | '回答しない'
  satisfaction: '満足' | '普通' | '不満'
  impression: string
  receipt: {
    fileName: string
  }
  createdAt: string
}
