import { DashPreset, SectionKind } from './types';

export const DASH_PRESETS: Record<SectionKind, DashPreset> = {
  title: {
    base: 40,
    bump: 70,
    thickness: 1,
    className: 'bg-foreground',
  },
  subtitle: {
    base: 36,
    bump: 64,
    thickness: 1,
    className: 'bg-foreground',
  },
  section: {
    base: 30,
    bump: 56,
    thickness: 1,
    className: 'bg-muted-foreground/40',
  },
  body: {
    base: 24,
    bump: 50,
    thickness: 1,
    className: 'bg-muted-foreground/40',
  },
};
