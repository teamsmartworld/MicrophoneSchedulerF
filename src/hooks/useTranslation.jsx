import { translations } from '../i18n/translations';
import { useTheme } from './useTheme';

export const useTranslation = () => {
  const { language } = useTheme();
  
  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  return { t };
};