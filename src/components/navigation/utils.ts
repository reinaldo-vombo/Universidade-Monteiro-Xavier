import { ProximitySection, SectionKind } from './types';

export const getSectionElement = (id: string) =>
  typeof document === 'undefined' ? null : document.getElementById(id);

export const getSectionKind = (section: ProximitySection): SectionKind => {
  if (section.kind) return section.kind;
  if (section.level === 1) return 'title';
  if (section.level === 2) return 'subtitle';
  if (section.level === 3) return 'section';
  return 'body';
};

export const getElementSectionKind = (id: string): SectionKind | undefined => {
  const heading = getSectionElement(id)?.querySelector(
    'h1, h2, h3, h4, h5, h6',
  );
  const tagName = heading?.tagName.toLowerCase();

  if (tagName === 'h1') return 'title';
  if (tagName === 'h2') return 'subtitle';
  if (tagName === 'h3') return 'section';
  if (tagName) return 'body';
};

export const getScrollParent = (element: HTMLElement) => {
  let parent = element.parentElement;

  while (parent) {
    const { overflowY } = window.getComputedStyle(parent);

    if (/(auto|scroll|overlay)/.test(overflowY)) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return window;
};
