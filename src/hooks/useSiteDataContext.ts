import { createContext, useContext } from 'react';
import type { SiteData } from '@/hooks/useSiteData';

export const SiteDataContext = createContext<SiteData | null>(null);

export function useSiteDataContext(): SiteData {
  const value = useContext(SiteDataContext);
  if (!value) throw new Error('SiteDataContext is missing');
  return value;
}
