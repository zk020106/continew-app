import { createRouteGuard } from '@continew-app/core'
import { useStaffStore } from '@/stores/staff'

export const routeGuard = createRouteGuard({
  isAuthenticated: () => Boolean(useStaffStore().token),
  loginUrl: '/pages/login/index',
  whitelist: [
    '/pages/login/index',
    '/pages/fill/index',
    '/pages/punch-fix/index',
  ],
})
