/**
 * Explicit development context for http://localhost:5173/login.
 * This is not a production registry row. Callers pass it only in development.
 */
export const developmentLoginSetting = {
  hostname: 'localhost',
  port: '5173',
  pathname: '/login',
  areaCode: 'platform_panel',
} as const

export type DevelopmentLoginSetting = {
  hostname: string
  port: string
  pathname: string
  areaCode: string
}
