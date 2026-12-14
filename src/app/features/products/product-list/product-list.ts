import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { Product } from '@core/models/api.models';
import { errorMessage } from '@core/interceptors/error.interceptor';
import { ProductsService } from '@core/services/products.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { LoadingSpinner } from '@shared/components/loading-spinner/loading-spinner';
import { PageHeader } from '@shared/components/page-header/page-header';

const PAGE_SIZE = 10;

/**
 * Lista de produtos somente leitura (GET /api/products), para ver a
 * integração com a API .NET funcionando de ponta a ponta: login JWT,
 * interceptor de autenticação e tabela Material com dados reais.
 *
 * Na versão completa esta tela vira o CRUD inteiro: criar, editar e
 * excluir com formulário validado, busca, paginação de servidor,
 * diálogo de confirmação e feedback em snackbar.
 */
@Component({
  selector: 'app-product-list',
  imports: [
    CurrencyPipe,
    DatePipe,
    PageHeader,
    EmptyState,
    LoadingSpinner,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {
  private readonly productsService = inject(ProductsService);

  protected readonly displayedColumns = ['name', 'price', 'createdAt'];
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly products = signal<Product[]>([]);
  protected readonly totalItems = signal(0);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.productsService.list(1, PAGE_SIZE).subscribe({
      next: (result) => {
        this.products.set(result.items);
        this.totalItems.set(result.totalItems);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.error.set(errorMessage(err));
      },
    });
  }
}
