import { LucideIcon } from 'lucide-react';

// Navigation Types
export interface NavigationItem {
  name: string;
  href: string;
  icon?: string;
}

// Premium Solution Types
export interface Solution {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  stats: string;
  gradient: string;
  bgGradient: string;
}

// Premium Technology Types
export interface TechStack {
  icon: LucideIcon;
  title: string;
  description: string;
  details: string[];
  gradient: string;
  bgColor: string;
}

export interface Demo {
  title: string;
  description: string;
  stats: DemoStat[];
  color: string;
}

export interface DemoStat {
  label: string;
  value: string;
  icon: LucideIcon;
}

// Premium About Types
export interface Achievement {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  year: string;
  gradient: string;
  bgGradient: string;
}

export interface Partner {
  name: string;
  type: string;
  icon: string;
  gradient: string;
}

// Premium Contact Types
export interface ContactMethod {
  icon: LucideIcon;
  title: string;
  value: string;
  description: string;
  href: string;
  gradient: string;
  bgGradient: string;
}

// Premium Stats Type
export interface Stat {
  number?: string;
  value?: string;
  label: string;
  icon?: LucideIcon;
  gradient?: string;
}

// Premium Info Item Type
export interface InfoItem {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight?: string;
  gradient?: string;
}

// Animation Types
export interface AnimationConfig {
  initial?: object;
  animate?: object;
  exit?: object;
  transition?: object;
  viewport?: { once?: boolean };
  delay?: number;
}

// Premium Color System Types
export interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950?: string;
}

export interface AccentColors {
  cyan: string;
  emerald: string;
  amber: string;
  rose: string;
  purple: string;
  violet: string;
}

export interface SemanticColors {
  light: string;
  DEFAULT: string;
  dark: string;
}

export interface GlassEffects {
  light: string;
  medium: string;
  strong: string;
  dark: string;
}

export interface PremiumColorSystem {
  primary: ColorPalette;
  accent: AccentColors;
  neutral: ColorPalette;
  success: SemanticColors;
  warning: SemanticColors;
  error: SemanticColors;
  gradients: Record<string, string>;
  glass: GlassEffects;
}

// Interactive Elements
export interface HoverState {
  isHovered: boolean;
  index?: number | null;
}

export interface MousePosition {
  x: number;
  y: number;
}

// Loading State Types
export interface LoadingState {
  isLoading: boolean;
  progress?: number;
}

// Premium Component Props
export interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  bgGradient?: string;
  hover?: boolean;
  animation?: AnimationConfig;
}

export interface PremiumButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  gradient?: string;
  icon?: LucideIcon;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

// Feature Enhancement Types
export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
  isActive?: boolean;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
}

// Premium Layout Types
export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: 'white' | 'gray' | 'gradient' | 'dark';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
}

// Performance Types
export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

// Accessibility Types
export interface A11yProps {
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  role?: string;
  tabIndex?: number;
}