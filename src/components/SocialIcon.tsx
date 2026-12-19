import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { FaLink } from 'react-icons/fa';
import type { Social } from '../data/types';

/**
 * Official brand marks for social platforms, pulled from Font Awesome 6
 * (`react-icons/fa6`) instead of generic Lucide glyphs. Unknown icons
 * fall back to a neutral link mark.
 */
const iconMap: Partial<Record<Social['icon'], typeof FaGithub>> = {
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  youtube: FaYoutube,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  mail: FaEnvelope,
};

export function SocialIcon({ name }: { name: Social['icon'] }) {
  const Icon = iconMap[name] ?? FaLink;
  return <Icon aria-hidden="true" focusable="false" />;
}
