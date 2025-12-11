import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en.json";
import od from "../locales/od.json";
import { storage } from "./storage";
import { LanguageObject } from "../types/data-types";

const resources = { en, od };

export const LanguagesSupported: LanguageObject[] = [
  { label: "English", value: "en" },
  { label: "ଓଡ଼ିଆ", value: "od" },
];

export const defaultLanguage = window._env_.DEFAULT_LANG;

export const selected_language = storage.getItem(storage.SELECTED_LANGUAGE);

i18n.use(initReactI18next).init({
  resources,
  lng: selected_language ? selected_language : defaultLanguage,
  fallbackLng: defaultLanguage,
  interpolation: {
    escapeValue: false,
  },
});

export const switchLanguage = async (language: string) => {
  storage.setItem(storage.SELECTED_LANGUAGE, language);
  await i18n.changeLanguage(language);
};

export const isRTL = (language: string) => {
  return language === "ar";
};

export const getDirCurrentLanguage = (language: string) => {
  return isRTL(language) ? "rtl" : "ltr";
};
