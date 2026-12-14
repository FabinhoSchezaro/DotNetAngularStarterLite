import { Injectable } from '@angular/core';

const TOKEN_KEY = 'template-angular-dotnet.access-token';

/**
 * Guarda o JWT em sessionStorage.
 *
 * Escolha do template: sessionStorage (some ao fechar a aba) é um meio
 * termo simples para um starter. A alternativa mais segura em produção
 * é a API emitir o token em cookie httpOnly + Secure + SameSite, que o
 * JavaScript não consegue ler (protege contra XSS) — mas isso exige
 * mudança na API .NET e proteção CSRF. Veja o README.
 */
@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  get(): string | null {
    try {
      return sessionStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }

  set(token: string): void {
    try {
      sessionStorage.setItem(TOKEN_KEY, token);
    } catch {
      // Storage indisponível (modo privado etc.): a sessão dura só em memória.
    }
  }

  clear(): void {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignora: nada a limpar se o storage não existe.
    }
  }
}
