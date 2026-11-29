import type { Dictionary } from '@/content/i18n';

/** Home sections in page order; the rail, the top bar menu and the command palette all list these. */
export function homeSections(dict: Dictionary, showWriting: boolean) {
  return [
    { id: 'now', label: dict.now.sectionTitle },
    { id: 'work', label: dict.projects.sectionTitle },
    { id: 'career', label: dict.experience.sectionTitle },
    { id: 'stack', label: dict.skills.sectionTitle },
    ...(showWriting ? [{ id: 'writing', label: dict.writing.sectionTitle }] : []),
    { id: 'approach', label: dict.approach.sectionTitle },
    { id: 'contact', label: dict.contact.sectionTitle },
  ];
}
