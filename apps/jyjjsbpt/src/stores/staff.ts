import type { StaffBrief, StaffMeResp } from '@/api/staff'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchStaffMe, staffLogin, staffLogout } from '@/api/staff'

const TOKEN_STORAGE_KEY = 'jyjjsbpt_staff_token'
const BRIEF_STORAGE_KEY = 'jyjjsbpt_staff_brief'

function readToken(): string {
  const val = uni.getStorageSync(TOKEN_STORAGE_KEY)
  return typeof val === 'string' ? val : ''
}

function readBrief(): StaffBrief | null {
  try {
    const raw = uni.getStorageSync(BRIEF_STORAGE_KEY)
    if (typeof raw === 'string' && raw)
      return JSON.parse(raw) as StaffBrief
  }
  catch {
    return null
  }
  return null
}

export const useStaffStore = defineStore('staff', () => {
  const token = ref<string>(readToken())
  const brief = ref<StaffBrief | null>(readBrief())
  const me = ref<StaffMeResp | null>(null)

  async function login(phone: string, idCardTail: string) {
    const res = await staffLogin({ phone: phone.trim(), idCardTail: idCardTail.trim() })
    token.value = res.token
    brief.value = res.staff
    uni.setStorageSync(TOKEN_STORAGE_KEY, res.token)
    uni.setStorageSync(BRIEF_STORAGE_KEY, JSON.stringify(res.staff))
    return res
  }

  async function loadMe() {
    if (!token.value)
      return null
    const data = await fetchStaffMe()
    me.value = data
    return data
  }

  function resetLocalState() {
    token.value = ''
    brief.value = null
    me.value = null
    uni.removeStorageSync(TOKEN_STORAGE_KEY)
    uni.removeStorageSync(BRIEF_STORAGE_KEY)
  }

  async function logout() {
    try {
      if (token.value)
        await staffLogout()
    }
    finally {
      resetLocalState()
    }
  }

  return {
    token,
    brief,
    me,
    login,
    loadMe,
    logout,
    resetLocalState,
  }
})
