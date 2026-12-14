import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '@core/services/auth.service';
import { DarkNeonLensMenu } from '@shared/components/dark-neon-lens-menu/dark-neon-lens-menu';
import { ThemeToggle } from '@shared/components/theme-toggle/theme-toggle';
import { GLASS_ICONS, GlassMenuItem } from '@shared/components/glass-menu-item';

interface NavItem {
  id: string;
  label: string;
  path: string;
  /** Ícone Material da sidebar (desktop). */
  icon: string;
  /** Ícone SVG do menu Dark Neon Lens (mobile). */
  iconPath: string;
}

// Versão lite: início + lista de produtos somente leitura.
// Dashboard e CRUD completo fazem parte da versão completa.
const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Início', path: '/inicio', icon: 'home', iconPath: GLASS_ICONS.home },
  { id: 'products', label: 'Produtos', path: '/products', icon: 'inventory_2', iconPath: GLASS_ICONS.box },
];

/**
 * Shell responsivo da área logada:
 * - Desktop (>= 900px): mat-sidenav lateral + mat-toolbar.
 * - Mobile (< 900px): mat-toolbar compacta + menu Dark Neon Lens
 *   fixo embaixo como navegação principal (identidade do template).
 */
@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    DarkNeonLensMenu,
    ThemeToggle,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatToolbarModule,
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly user = this.auth.currentUser;
  protected readonly navItems = NAV_ITEMS;

  /** Itens do menu mobile (Dark Neon Lens), incluindo Sair. */
  protected readonly mobileItems: GlassMenuItem[] = [
    ...NAV_ITEMS.map(({ id, label, iconPath }) => ({ id, label, iconPath })),
    { id: 'logout', label: 'Sair', iconPath: GLASS_ICONS.logout },
  ];

  private readonly currentUrl = signal(this.router.url);

  /** Item ativo do menu mobile derivado da rota atual. */
  protected readonly activeMobileId = computed(() => {
    const url = this.currentUrl();
    if (url.startsWith('/products')) return 'products';
    return 'home';
  });

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));
  }

  protected onMobileSelect(item: GlassMenuItem): void {
    if (item.id === 'logout') {
      this.logout();
      return;
    }
    const target = NAV_ITEMS.find((nav) => nav.id === item.id);
    if (target) void this.router.navigateByUrl(target.path);
  }

  protected logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
