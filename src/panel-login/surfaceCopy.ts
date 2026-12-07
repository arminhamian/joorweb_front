import { panelCopy } from './copy'

/** Shown on the login page. Does not select an area or a login domain. */
export type LoginSurface = {
  brand: string
  brandLead: string
  mark: string
  userLead: string
  showcasePill: string
  showcaseTitle: string
  showcaseLead: string
  copyRight: string
  robotAlt: string
  documentTitle: string
  supportPhone: string
  supportTel: string
}

const platformIntro =
  'تمام بخش‌های پلتفرم جوروب را یکپارچه مدیریت کنید. فروشگاه‌ها، کاربران، ماژول‌ها و عملیات پلتفرم در یک پنل مدیریتی در دسترس شما هستند.'

const supportPhone = '09024521213'
const supportTel = 'tel:09024521213'

function hostKey(hostname: string) {
  return hostname.trim().toLowerCase().replace(/\.$/, '')
}

export function isPlatformLoginHost(hostname: string) {
  const host = hostKey(hostname)
  return host === 'localhost' || host === '127.0.0.1' || host === 'panel.joorweb.com'
}

export function loginSurface(hostname: string): LoginSurface {
  if (isPlatformLoginHost(hostname)) {
    return {
      brand: 'جوروب',
      brandLead: 'پنل مدیریت پلتفرم',
      mark: 'ج',
      userLead: 'نام کاربری و رمز عبور را بنویسید.',
      showcasePill: 'پنل مدیریت پلتفرم',
      showcaseTitle: 'پنل مدیریت پلتفرم',
      showcaseLead: platformIntro,
      copyRight: '© جوروب',
      robotAlt: 'ربات جوروب',
      documentTitle: 'ورود | پنل مدیریت پلتفرم',
      supportPhone,
      supportTel,
    }
  }
  return {
    brand: panelCopy.brand,
    brandLead: panelCopy.brandLead,
    mark: panelCopy.mark,
    userLead: panelCopy.userLead,
    showcasePill: panelCopy.showcasePill,
    showcaseTitle: panelCopy.showcaseTitle,
    showcaseLead: panelCopy.showcaseLead,
    copyRight: panelCopy.copyRight,
    robotAlt: panelCopy.robotAlt,
    documentTitle: 'ورود | فروشگاه نمونه',
    supportPhone,
    supportTel,
  }
}
