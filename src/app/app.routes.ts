import { Routes } from '@angular/router';
import { authGuard, guestGuard } from '@core/guards/auth.guard';

/**
 * Rotas da versão lite, com lazy loading por feature.
 * A área logada vive dentro do Shell (sidebar no desktop,
 * menu Dark Neon Lens no mobile) e tem duas telas: a página
 * inicial de boas-vindas e a lista de produtos somente leitura.
 * Dashboard e CRUD completo fazem parte da versão completa.
 */
export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('@features/auth/login/login').then((m) => m.Login),
    title: 'Login · Template Angular Lite + .NET',
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('@layout/shell/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'inicio' },
      {
        path: 'inicio',
        loadComponent: () => import('@features/home/home').then((m) => m.Home),
        title: 'Início · Template Angular Lite + .NET',
      },
      {
        path: 'products',
        loadComponent: () =>
          import('@features/products/product-list/product-list').then(
            (m) => m.ProductList,
          ),
        title: 'Produtos · Template Angular Lite + .NET',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
