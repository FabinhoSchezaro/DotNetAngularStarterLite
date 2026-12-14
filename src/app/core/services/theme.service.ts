import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'template-angular-dotnet.theme';

/**
 * Tema claro/escuro.
 * - Padrão: escuro (combina com o menu Dark Neon Lens).
 * - Primeira visita: respeita o prefers-color-scheme do sistema.
 * - Depois que o usuário escolhe, a preferência fica em localStorage.
 * O tema é aplicado como data-theme="dark|light" no <html> e todas as
 * cores vêm de CSS variables (src/styles.scss), incluindo as variáveis
 * --glass-* do menu mobile.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<Theme>('dark');

  /** Chamado na inicialização do app (provideAppInitializer). */
  init(): void {
    this.apply(this.readInitialTheme());
  }

  toggle(): void {
    this.apply(this.theme() === 'dark' ? 'light' : 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, this.theme());
    } catch {
      // Sem localStorage, a escolha vale só para esta sessão.
    }
  }

  private readInitialTheme(): Theme {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Storage indisponível: cai para a preferência do sistema.
    }
    const prefersLight = this.document.defaultView?.matchMedia(
      '(prefers-color-scheme: light)',
    ).matches;
    return prefersLight ? 'light' : 'dark';
  }

  private apply(theme: Theme): void {
    this.theme.set(theme);
    this.document.documentElement.setAttribute('data-theme', theme);
    const meta = this.document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#0b0e1a' : '#eef0ff');
  }
}
