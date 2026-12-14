/**
 * Contratos da API .NET (DotNetApiStarter) usados pela versão lite.
 * Os contratos de escrita (criar/editar/excluir produto) fazem parte
 * da versão completa, junto com o CRUD.
 * O ASP.NET Core serializa em camelCase por padrão, então os campos
 * abaixo espelham exatamente o JSON retornado pelos controllers.
 */

/** POST /api/auth/login — corpo da requisição (LoginCommand). */
export interface LoginRequest {
  email: string;
  password: string;
}

/** POST /api/auth/login — resposta 200 (LoginResponse). */
export interface LoginResponse {
  accessToken: string;
  /** Data/hora de expiração do token (ISO 8601, UTC). */
  expiresAt: string;
}

/** Usuário extraído das claims do JWT (sub, unique_name, email, role). */
export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: string;
  /** Expiração do token em segundos desde a época (claim `exp`). */
  expiresAtEpochSeconds: number;
}

/** Produto retornado pela API (GetProductResponse). */
export interface Product {
  id: string;
  name: string;
  price: number;
  createdBy: string;
  createdAt: string;
  updatedBy: string | null;
  updatedAt: string | null;
}

/** Resultado paginado da API (PagedResult<T>). */
export interface PagedResult<T> {
  items: T[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Formatos de erro da API:
 * - Result Pattern (login inválido, produto não encontrado):
 *   { code: string, message: string } em camelCase.
 * - ExceptionMiddleware (validação 400, 404, 500): serializa com
 *   System.Text.Json sem política de nomes, ou seja, PascalCase:
 *   { StatusCode, Message } e { StatusCode, Message, Errors }.
 * O interceptor de erros normaliza os dois formatos.
 */
export interface ApiErrorBody {
  code?: string;
  message?: string;
  Code?: string;
  Message?: string;
  StatusCode?: number;
  Errors?: Record<string, string[]>;
  errors?: Record<string, string[]>;
}

/** Erro já normalizado para exibição na tela. */
export interface NormalizedApiError {
  status: number;
  message: string;
  /** Erros de validação por campo (400), quando houver. */
  fieldErrors: Record<string, string[]>;
}
