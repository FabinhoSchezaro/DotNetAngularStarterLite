import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '@env/environment';
import { CurrentUser, LoginRequest, LoginResponse } from '@core/models/api.models';
import { TokenStorageService } from './token-storage.service';

/** Claims como o JwtProvider da API as emite (nomes curtos do JWT). */
interface JwtClaims {
  sub?: string;
  unique_name?: string;
  name?: string;
  email?: string;
  role?: string;
  exp?: number;
  [claim: string]: unknown;
}

const CLAIM_NAME_IDENTIFIER =
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
const CLAIM_NAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const CLAIM_EMAIL =
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
const CLAIM_ROLE = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

/**
 * Autenticação contra POST /api/auth/login.
 * Não existe endpoint de registro na API: o usuário é criado direto no
 * banco (veja o README da API). Por isso não há método register aqui.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  private readonly tokenSignal = signal<string | null>(this.tokenStorage.get());

  /** Usuário logado (claims do JWT) ou null. */
  readonly currentUser = computed<CurrentUser | null>(() => {
    const token = this.tokenSignal();
    return token ? decodeUser(token) : null;
  });

  readonly isAuthenticated = computed(() => {
    const user = this.currentUser();
    return user !== null && user.expiresAtEpochSeconds * 1000 > Date.now();
  });

  get accessToken(): string | null {
    return this.tokenSignal();
  }

  login(request: LoginRequest): Observable<CurrentUser> {
    return this.http
      .post<LoginResponse>(`${this.apiBaseUrl}/api/auth/login`, request)
      .pipe(
        tap((response) => {
          this.tokenStorage.set(response.accessToken);
          this.tokenSignal.set(response.accessToken);
        }),
        map((response) => {
          const user = decodeUser(response.accessToken);
          if (!user) {
            throw new Error('A API retornou um token inválido.');
          }
          return user;
        }),
      );
  }

  logout(): void {
    this.tokenStorage.clear();
    this.tokenSignal.set(null);
  }

}

function decodeUser(token: string): CurrentUser | null {
  const parts = token.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(payload)
        .split('')
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`)
        .join(''),
    );
    const claims = JSON.parse(json) as JwtClaims;
    const id = claims.sub ?? asString(claims[CLAIM_NAME_IDENTIFIER]);
    if (!id || typeof claims.exp !== 'number') return null;
    return {
      id,
      name: claims.unique_name ?? claims.name ?? asString(claims[CLAIM_NAME]) ?? '',
      email: claims.email ?? asString(claims[CLAIM_EMAIL]) ?? '',
      role: claims.role ?? asString(claims[CLAIM_ROLE]) ?? '',
      expiresAtEpochSeconds: claims.exp,
    };
  } catch {
    return null;
  }
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}
