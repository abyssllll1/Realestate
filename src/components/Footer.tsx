import { Mail, MapPin, Phone } from 'lucide-react';
import { ActiveScreen } from '../types';
import Logo from './ui/Logo';

interface FooterProps {
  onNavigate: (screen: ActiveScreen) => void;
  isLoggedIn: boolean;
}

export default function Footer({ onNavigate, isLoggedIn }: FooterProps) {
  const links: Array<{ label: string; screen: ActiveScreen }> = [
    { label: 'Home', screen: 'Home' },
    { label: 'Properties', screen: 'Properties' },
    { label: 'Agents', screen: 'Agents' },
    isLoggedIn
      ? { label: 'Dashboard', screen: 'AdminDashboard' }
      : { label: 'Sign in', screen: 'Login' },
  ];

  return (
    <footer className="dark relative overflow-hidden bg-[#0b1448]">
      <div className="jali absolute inset-0 text-white/[0.05]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6 space-y-5">
            <Logo onClick={() => onNavigate('Home')} />
            <p className="text-body-md text-on-surface-variant max-w-sm">
              Homes, apartments and commercial spaces across Lahore and Islamabad, each with a named
              advisor.
            </p>
          </div>

          <nav className="md:col-span-2" aria-label="Footer">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.screen)}
                    className="py-1.5 text-body-md text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="md:col-span-4 space-y-4 text-body-md text-on-surface-variant">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-tile flex-shrink-0 mt-0.5" aria-hidden="true" />
              Gulberg III, Lahore and Blue Area, Islamabad
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-tile flex-shrink-0" aria-hidden="true" />
              <a href="tel:+924235000000" className="hover:text-white transition-colors">
                +92 42 3500 0000
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-tile flex-shrink-0" aria-hidden="true" />
              <a href="mailto:hello@estateelite.pk" className="hover:text-white transition-colors">
                hello@estateelite.pk
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-14 text-[13px] text-on-surface-muted">
          © {new Date().getFullYear()} EstateElite Pakistan. Built as a Database Systems project.
        </p>
      </div>
    </footer>
  );
}
