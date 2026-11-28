import type { Language } from '../features/preferences/types.ts'

export const shellCopy = {
  fa: {
    title: 'جوروب، مدیریت',
    product: 'جوروب',
    navigation: 'ناوبری',
    menu: 'منو',
    language: 'زبان',
    direction: 'جهت',
    persian: 'فارسی',
    english: 'English',
    rtl: 'راست به چپ',
    ltr: 'چپ به راست',
    shell: 'پوسته',
    empty: 'هنوز ماژول کسب‌وکاری به این پوسته وصل نشده است.',
    notFound: 'این مسیر در پوسته نیست.',
  },
  en: {
    title: 'Joorweb Admin',
    product: 'Joorweb',
    navigation: 'Navigation',
    menu: 'Menu',
    language: 'Language',
    direction: 'Direction',
    persian: 'فارسی',
    english: 'English',
    rtl: 'Right to left',
    ltr: 'Left to right',
    shell: 'Shell',
    empty: 'No business module is connected to this shell.',
    notFound: 'This path is not in the shell.',
  },
} as const satisfies Record<Language, Record<string, string>>
