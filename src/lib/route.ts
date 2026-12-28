import { ActiveScreen } from '../types';

const paths: Partial<Record<ActiveScreen, string>> = {
  Home: '#/',
  Properties: '#/properties',
  Agents: '#/agents',
  AddProperty: '#/new-listing',
  AdminDashboard: '#/dashboard',
  Login: '#/sign-in',
};

export interface Route {
  screen: ActiveScreen;
  propertyId: string | null;
}

export function routeToHash({ screen, propertyId }: Route): string {
  if (screen === 'PropertyDetail') return `#/properties/${encodeURIComponent(propertyId ?? '')}`;
  return paths[screen] ?? '#/';
}

/** Returns null for hashes that are not routes, such as the skip link's target. */
export function hashToRoute(hash: string): Route | null {
  if (hash === '' || hash === '#') return { screen: 'Home', propertyId: null };
  if (!hash.startsWith('#/')) return null;
  const detail = hash.match(/^#\/properties\/(.+)$/);
  if (detail) {
    try {
      return { screen: 'PropertyDetail', propertyId: decodeURIComponent(detail[1]) };
    } catch {
      return { screen: 'Properties', propertyId: null };
    }
  }
  const match = (Object.keys(paths) as ActiveScreen[]).find((screen) => paths[screen] === hash);
  return { screen: match ?? 'Home', propertyId: null };
}
