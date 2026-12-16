import Icon from './Icon.jsx';
import { Select } from './controls.jsx';
import { LANGUAGES, useLanguage, useT } from '../lib/language.jsx';

/**
 * The language picker: each language under its own name. `compact` is the one in the page header,
 * which shrinks to a globe on a phone.
 */
export default function LanguageSwitch({ compact = false }) {
  const [language, setLanguage] = useLanguage();
  const t = useT();
  return (
    <Select
      className={compact ? 'lang compact' : 'lang'} icon={<Icon name="globe" size={18} />} align={compact ? 'right' : 'left'} search={false}
      options={LANGUAGES.map((l) => [l.code, l.native])} value={language} onChange={setLanguage} placeholder={t('Language')}
    />
  );
}
