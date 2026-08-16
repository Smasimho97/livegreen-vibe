import * as en from '../data/content';
import * as zh from '../data/content.zh';
import { useLanguage } from './LanguageContext';

const modules = { en, zh };

// Every page pulls its copy through this hook instead of importing
// data/content directly, so switching languages never needs a second
// code path in the component itself.
export function useContent() {
  const { lang } = useLanguage();
  return modules[lang];
}
