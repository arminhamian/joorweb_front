export type LoginContextRow = {
  hostname: string
  pathname: string
  areaCode: string
}

/** Production contexts only. Development hosts are not rows in this list. */
export const productionLoginContexts: readonly LoginContextRow[] = [
  {
    hostname: 'panel.joorweb.com',
    pathname: '/',
    areaCode: 'platform_panel',
  },
]
