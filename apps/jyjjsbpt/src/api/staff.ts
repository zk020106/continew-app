import { continewResponseAdapter } from '@continew-app/admin-adapter'
import { createRequestor } from '@continew-app/core'
import { API_BASE_URL } from '@/config'
import { feedback } from './feedback'

export interface StaffLoginReq {
  phone: string
  idCardTail: string
}

export interface StaffBrief {
  name: string
  enterpriseName: string
  type: number
}

export interface StaffLoginResp {
  token: string
  expireTime?: string
  staff: StaffBrief
}

export interface StaffMeResp {
  id: number | string
  name: string
  phone: string
  idCardNo: string
  type: number
  employmentDate?: string
  leaveDate?: string
  school?: string
  major?: string
  enterpriseName?: string
  bankName?: string
  bankCardTail?: string
  address?: string
  emergencyContact?: string
  emergencyPhone?: string
}

export interface StaffMeUpdateReq {
  address?: string
  emergencyContact?: string
  emergencyPhone?: string
}

export interface StaffVerifyItem {
  key: 'idcard' | 'ssn' | 'student' | 'contract' | string
  label: string
  channel: string
  result: 0 | 1 | null
  verifiedTime?: string
  detail?: string
}

export interface StaffVerifyResp {
  items: StaffVerifyItem[]
}

export interface StaffAttendanceCurrent {
  statMonth?: string
  expectedDays: number
  actualDays: number
  rate: number
  threshold: number
  qualified: boolean
}

export interface StaffPunchItem {
  date: string
  punchIn?: string
  punchOut?: string
  status: number
}

export interface StaffAttendanceMonth {
  month: string
  expectedDays: number
  actualDays: number
  rate: number
  qualified: boolean
}

export interface StaffAttendanceResp {
  current?: StaffAttendanceCurrent | null
  today?: Partial<StaffPunchItem> | null
  days: StaffPunchItem[]
  months: StaffAttendanceMonth[]
}

export interface StaffSubsidyAccount {
  bankName?: string
  tail?: string
}

export interface StaffSubsidyItem {
  applyId: number | string
  name: string
  period?: string
  status: number
  months?: number
  monthlyAmount?: number
  amount: number
  payTime?: string
}

export interface StaffSubsidyResp {
  totalPaid: number
  pendingAmount: number
  account?: StaffSubsidyAccount
  items: StaffSubsidyItem[]
}

export interface StaffProgressStep {
  key: string
  label: string
  state: 0 | 1 | 2
}

export interface StaffProgressTodo {
  kind: 'material' | 'profile' | string
  title: string
  detail?: string
  deadline?: string
}

export interface StaffProgressResp {
  applyId?: number | string
  applyNo?: string
  status?: number
  steps: StaffProgressStep[]
  todos: StaffProgressTodo[]
}

export interface StaffMaterialItem {
  type: number
  typeName: string
  required: boolean
  status: number
  fileId?: number | string
  verifyRemark?: string
}

export interface StaffMaterialRequest {
  id: number | string
  type: number
  typeName: string
  reason?: string
  status: number
  createTime?: string
}

export interface StaffMaterialsResp {
  items: StaffMaterialItem[]
  requests: StaffMaterialRequest[]
}

export interface StaffUploadResp {
  fileId: number | string
  url?: string
}

export interface StaffMessageItem {
  id: number | string
  category: number
  title: string
  content: string
  read: boolean
  createTime: string
}

export interface StaffMessagesResp {
  unread: number
  total: number
  list: StaffMessageItem[]
}

export interface H5FillContextResp {
  enterpriseName: string
  expireTime?: string
  remainingUses?: number | null
}

export interface H5SubmitReq {
  token: string
  name: string
  idCardNo: string
  phone?: string
  school?: string
  major?: string
  bankCardNo?: string
  bankName?: string
  materialFileIds?: Array<number | string>
}

export interface PunchFixH5Req {
  enterpriseId: number | string
  idCardNo: string
  fixDate: string
  fixTime: string
  reason: string
}

export interface StaffSessionHooks {
  getToken: () => string
  onSessionInvalid: () => void
}

let sessionHooks: StaffSessionHooks = {
  getToken: () => '',
  onSessionInvalid: () => {},
}

export function bindStaffSessionHooks(hooks: StaffSessionHooks) {
  sessionHooks = hooks
}

export const staffHttp = createRequestor({
  baseUrl: API_BASE_URL,
  getHeaders: () => {
    const token = sessionHooks.getToken()
    return token ? { 'X-Staff-Token': token } : {}
  },
  responseAdapter: continewResponseAdapter,
  onBusinessError: (err) => {
    if (err.message.includes('未登录') || err.message.includes('会话已失效')) {
      sessionHooks.onSessionInvalid()
      uni.reLaunch({ url: '/pages/login/index' })
    }
  },
  onErrorToast: message => feedback.show(message),
})

export function staffLogin(data: StaffLoginReq) {
  return staffHttp.post<StaffLoginResp>('/employment/h5/staff/login', data)
}

export function staffLogout() {
  return staffHttp.post<void>('/employment/h5/staff/logout', undefined, { silent: true })
}

export function fetchStaffMe() {
  return staffHttp.get<StaffMeResp>('/employment/h5/staff/me')
}

export function updateStaffMe(data: StaffMeUpdateReq) {
  return staffHttp.put<void>('/employment/h5/staff/me', data)
}

export function fetchStaffVerify() {
  return staffHttp.get<StaffVerifyResp>('/employment/h5/staff/verify')
}

export function fetchStaffAttendance(month?: string) {
  return staffHttp.get<StaffAttendanceResp>(
    '/employment/h5/staff/attendance',
    month ? { month } : undefined,
  )
}

export function fetchStaffSubsidy() {
  return staffHttp.get<StaffSubsidyResp>('/employment/h5/staff/subsidy')
}

export function fetchStaffProgress() {
  return staffHttp.get<StaffProgressResp>('/employment/h5/staff/progress')
}

export function fetchStaffMaterials() {
  return staffHttp.get<StaffMaterialsResp>('/employment/h5/staff/materials')
}

export function uploadStaffFile(filePath: string) {
  return staffHttp.upload<StaffUploadResp>('/employment/h5/staff/upload', {
    filePath,
    name: 'file',
  })
}

export function submitStaffMaterial(data: { type: number, fileId: number | string }) {
  return staffHttp.post<number | string>('/employment/h5/staff/materials', data)
}

export function fetchStaffMessages(params?: { category?: number, page?: number, size?: number }) {
  return staffHttp.get<StaffMessagesResp>('/employment/h5/staff/messages', params)
}

export function markMessagesRead(data: { ids?: Array<number | string>, all?: boolean }) {
  return staffHttp.post<void>('/employment/h5/staff/messages/read', data)
}

export function fetchFillContext(token: string) {
  return staffHttp.get<H5FillContextResp>('/employment/h5/context', { token })
}

export function submitFillForm(data: H5SubmitReq) {
  return staffHttp.post<void>('/employment/h5/submit', data)
}

export function submitPunchFix(data: PunchFixH5Req) {
  return staffHttp.post<number | string>('/employment/h5/punchfix', data)
}
