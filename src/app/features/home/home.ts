import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { PageHeader } from '@shared/components/page-header/page-header';

/**
 * Página inicial da versão lite: boas-vindas e um resumo honesto do
 * que esta versão tem e do que a versão completa adiciona (dashboard
 * com dados reais, CRUD completo de produtos e suíte de testes).
 */
@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    PageHeader,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatListModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly auth = inject(AuthService);

  protected readonly user = this.auth.currentUser;

  protected readonly fullVersionFeatures = [
    'Dashboard com dados reais da API e cards de resumo',
    'CRUD completo de produtos: criar, editar e excluir',
    'Formulário validado espelhando as regras da API, com erros por campo',
    'Busca e paginação de servidor na lista de produtos',
    'Diálogo de confirmação e feedback em snackbar',
    'Suíte de testes unitários cobrindo as regras de negócio',
  ];
}
