import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiErrorBody, NormalizedApiError } from '@core/models/api.models';

/**
 * Normaliza os erros da API para um formato único de exibição.
 * A API tem dois formatos (camelCase do Result Pattern e PascalCase do
 * ExceptionMiddleware); aqui os dois viram NormalizedApiError.
 * Os componentes recebem esse objeto no canal de erro do Observable.
 */
export const errorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) => throwError(() => normalizeError(error))),
  );

export function normalizeError(error: unknown): NormalizedApiError {
  if (!(error instanceof HttpErrorResponse)) {
    return {
      status: 0,
      message: 'Algo deu errado. Tente novamente.',
      fieldErrors: {},
    };
  }

  if (error.status === 0) {
    return {
      status: 0,
      message:
        'Não foi possível falar com a API. Confira se ela está rodando e se o CORS está liberado para esta origem.',
      fieldErrors: {},
    };
  }

  const body = (typeof error.error === 'object' && error.error !== null
    ? error.error
    : {}) as ApiErrorBody;
  const fieldErrors = body.Errors ?? body.errors ?? {};
  const apiMessage = body.message ?? body.Message;
  const code = body.code ?? body.Code;

  if (code === 'Login.InvalidCredentials') {
    return { status: error.status, message: 'E-mail ou senha inválidos.', fieldErrors };
  }
  if (code === 'Products.NotFound') {
    return { status: error.status, message: 'Produto não encontrado.', fieldErrors };
  }
  if (error.status === 400 && Object.keys(fieldErrors).length > 0) {
    return {
      status: error.status,
      message: 'Confira os campos destacados e tente de novo.',
      fieldErrors,
    };
  }
  if (error.status === 401) {
    return {
      status: error.status,
      message: 'Sua sessão expirou. Faça login novamente.',
      fieldErrors,
    };
  }
  if (error.status === 404) {
    return { status: error.status, message: apiMessage ?? 'Recurso não encontrado.', fieldErrors };
  }
  if (error.status >= 500) {
    return {
      status: error.status,
      message: 'A API retornou um erro interno. Tente novamente em instantes.',
      fieldErrors,
    };
  }
  return {
    status: error.status,
    message: apiMessage ?? 'Não foi possível concluir a operação.',
    fieldErrors,
  };
}

/** Atalho para os componentes: extrai a mensagem de um erro normalizado. */
export function errorMessage(error: unknown): string {
  const normalized = error as Partial<NormalizedApiError> | null;
  return typeof normalized?.message === 'string'
    ? normalized.message
    : 'Algo deu errado. Tente novamente.';
}
