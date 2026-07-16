
import type { Metadata } from 'next';
import HomeClient from './page.client';

export const metadata: Metadata = {
  // Title template is in layout.tsx, so we don't strictly need it here, but can provide a specific one if desired.
  // Using default from layout is cleaner for Home usually unless we want "Home | CAMORIX".
  // Let's stick to the default "CAMORIX | ..." defined in layout.tsx by NOT defining title here,
  // or define it to override if needed. Layout has `default: "CAMORIX | ..."`
  // If I omit title here, it uses default.
  // I will add alternates and specific description if different from global.
  alternates: {
    canonical: 'https://camorix.com',
  },
};

export default function Page() {
  return <HomeClient />;
}
