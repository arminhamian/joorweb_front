/** The signed-in username, held in memory by the panel. It is not an API field. */
export function isPanelSuperAdmin(username: string | null | undefined): boolean {
  return username === 'super_admin'
}
