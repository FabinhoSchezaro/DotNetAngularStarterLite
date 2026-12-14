export interface GlassMenuItem {
  /** Identificador único do item (ex.: 'home'). */
  id: string;
  /** Rótulo exibido abaixo do ícone. */
  label: string;
  /** Path SVG (atributo `d`) desenhado num viewBox 0 0 24 24, estilo stroke. */
  iconPath: string;
}

/** Ícones SVG inline (stroke, viewBox 24x24) — sem biblioteca externa. */
export const GLASS_ICONS = {
  home: 'M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5',
  heart:
    'M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z',
  create: 'M12 5v14M5 12h14',
  profile: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5',
  alerts:
    'M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16ZM10 21a2.2 2.2 0 0 0 4 0',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  box: 'M12 3 21 7.5v9L12 21l-9-4.5v-9L12 3ZM3 7.5 12 12l9-4.5M12 12v9',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
} as const;

/** Itens padrão dos 6 menus (os mesmos do Reel de referência). */
export const DEFAULT_GLASS_ITEMS: GlassMenuItem[] = [
  { id: 'home', label: 'Home', iconPath: GLASS_ICONS.home },
  { id: 'likes', label: 'Likes', iconPath: GLASS_ICONS.heart },
  { id: 'create', label: 'Create', iconPath: GLASS_ICONS.create },
  { id: 'profile', label: 'Profile', iconPath: GLASS_ICONS.profile },
  { id: 'alerts', label: 'Alerts', iconPath: GLASS_ICONS.alerts },
];
