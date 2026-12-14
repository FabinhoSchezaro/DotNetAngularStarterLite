import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { AuthService } from '@core/services/auth.service';

/**
 * Interceptor funcional:
 * - anexa `Authorization: Bearer <token>` nas chamadas para a API;
 * - em 401 (exceto no próprio login), encerra a sessão e volta
 *   para a tela de login preservando a rota de retorno.
 */
/**
 * A URL é da API? Com `apiBaseUrl` vazio (proxy de desenvolvimento),
 * as chamadas são relativas e todas contam como API.
 */
export function isApiUrl(url: string, apiBaseUrl: string): boolean {
  return apiBaseUrl === '' || url.startsWith(apiBaseUrl);
}

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const isApiRequest = isApiUrl(request.url, environment.apiBaseUrl);
  const isLoginRequest = request.url.endsWith('/api/auth/login');
  const token = auth.accessToken;

  const authorizedRequest =
    isApiRequest && token && !isLoginRequest
      ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : request;

  return next(authorizedRequest).pipe(
    catchError((error: unknown) => {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        isApiRequest &&
        !isLoginRequest
      ) {
        auth.logout();
        void router.navigate(['/login'], {
          queryParams: { returnUrl: router.url },
        });
      }
      return throwError(() => error);
    }),
  );
};
