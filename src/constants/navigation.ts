export type NavLink = { id: string; label: string; href: string };

export type NavCategory = {
  id: string;
  label: string;
  href?: string; // sem href = a categoria não tem página própria
  links: NavLink[];
};

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'about',
    label: 'Universidade',
    href: '#',
    links: [
      { id: 'about', label: 'Sobre nós', href: '/sobre' },
      {
        id: 'life-in-campus',
        label: 'Alumni',
        href: '/sobre/alumni',
      },
      { id: 'location', label: 'Localização', href: '/sobre/localizacao' },
      { id: 'reitoria', label: 'Reitoria', href: '/sobre/reitoria' },
      { id: 'equipa', label: 'Equipa', href: '/sobre/equipa' },
    ],
  },
  {
    id: 'teaching',
    label: 'Ensino',
    href: '#',
    links: [
      {
        id: 'undergraduate',
        label: 'Licenciaturas',
        href: '/ensino/graduacao',
      },
      {
        id: 'postgraduate',
        label: 'Pós-graduação',
        href: '/ensino/pos-graduacao',
      },
    ],
  },
  {
    id: 'exame',
    label: 'Exame de Acesso',
    href: '#',
    links: [
      {
        id: 'exame',
        label: 'Exame de Acesso',
        href: '/candidatura',
      },
      {
        id: 'admission-exam',
        label: 'Inscrição Exames de Acesso',
        href: '/candidatura/inscricao-exames-de-acesso',
      },
    ],
  },
  {
    id: 'research',
    label: 'Investigação',
    href: '#',
    links: [
      { id: 'events', label: 'Eventos', href: '/investigacao/eventos' },
      { id: 'news', label: 'Noticias', href: '/investigacao/noticias' },
      {
        id: 'announcements',
        label: 'Comunicados',
        href: '/investigacao/comunicados',
      },
    ],
  },
  {
    id: 'services',
    label: 'Serviços',
    links: [
      {
        id: 'academic',
        label: 'Serviços Académicos',
        href: '/servicos/academicos',
      },
      {
        id: 'student',
        label: 'Apoio ao Estudante',
        href: '/servicos/estudante',
      },
    ],
  },
];
