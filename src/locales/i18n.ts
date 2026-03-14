import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import ja from './ja.json';
import ko from './ko.json';
import zh from './zh.json';

// Get the user's preferred language from the device
let deviceLanguage = 'ko';

if (Localization.getLocales && Localization.getLocales().length > 0) {
  // getLocales() returns an array of locales, first one is the preferred one
  // locale is usually in format "en-US", "ko-KR", so we split to get the language code
  const firstLocale = Localization.getLocales()[0];
  if (firstLocale && firstLocale.languageCode) {
    deviceLanguage = firstLocale.languageCode;
  }
} 

const resources = {
  ko: { translation: ko },
  en: { translation: en },
  ja: { translation: ja },
  zh: { translation: zh },
};

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    // default to 'ko' if the device language is not available in resources
    lng: Object.keys(resources).includes(deviceLanguage) ? deviceLanguage : 'ko',
    fallbackLng: 'ko',
    interpolation: {
      escapeValue: false,
    },
  } as any);

export default i18n;
