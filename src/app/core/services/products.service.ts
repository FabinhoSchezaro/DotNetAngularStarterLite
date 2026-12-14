import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { PagedResult, Product } from '@core/models/api.models';

/**
 * Leitura de produtos da API .NET (versão lite: somente leitura).
 * A rota exige JWT — o interceptor anexa o header Authorization
 * automaticamente. Criar, editar e excluir produtos, com formulário
 * validado e paginação de servidor, fazem parte da versão completa.
 */
@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/api/products`;

  /** GET /api/products?page=1&pageSize=10 (pageSize máximo: 100). */
  list(page: number, pageSize: number): Observable<PagedResult<Product>> {
    const params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);
    return this.http.get<PagedResult<Product>>(this.baseUrl, { params });
  }
}
