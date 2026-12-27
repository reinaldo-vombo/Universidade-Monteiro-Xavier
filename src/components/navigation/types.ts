import { MotionValue } from 'framer-motion';

export type Side = 'left' | 'right';
export type SectionKind = 'title' | 'subtitle' | 'section' | 'body';
export type SectionLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type ProximitySection = {
  id: string;
  label: string;
  href?: string;
  kind?: SectionKind;
  level?: SectionLevel;
};

export type DashPreset = {
  base: number;
  bump: number;
  thickness: number;
  className: string;
};

export type DashProps = {
  active: boolean;
  mouseY: MotionValue<number>;
  onSelect: (id: string) => void;
  registerDash: (id: string, node: HTMLButtonElement | null) => void;
  section: ProximitySection;
  sectionKind: SectionKind;
  side: Side;
};

export type ProximitySidebarProps = {
  activeOffset?: number;
  className?: string;
  sections: ProximitySection[];
  side?: Side;
};
