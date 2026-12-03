import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import english from '@/locales/en.json'

export const i18n = i18next.createInstance()

void i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: false,
  resources: { en: { translation: english } },
  interpolation: { escapeValue: false },
  initAsync: false,
})
