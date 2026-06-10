// Drop-in replacement for react-router's <Link> that automatically prefixes
// internal paths with the current language (`/ar/...` when Arabic). Import this
// instead of react-router's Link so every navigation keeps the user in their
// chosen language without changing a single `to=` prop.
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { localizePath } from '../../utils/locale';

const Link = ({ to, ...props }) => {
  const { i18n } = useTranslation();
  return <RouterLink to={localizePath(to, i18n.language)} {...props} />;
};

export { Link };
export default Link;
