import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '@core/services/theme.service';

/** Botão de alternância dark/light (mat-icon-button), acessível. */
@Component({
  selector: 'app-theme-toggle',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <button
      mat-icon-button
      type="button"
      [attr.aria-pressed]="theme() === 'light'"
      [attr.aria-label]="
        theme() === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
      "
      [matTooltip]="theme() === 'dark' ? 'Tema claro' : 'Tema escuro'"
      (click)="toggle()"
    >
      <mat-icon aria-hidden="true">
        {{ theme() === 'dark' ? 'light_mode' : 'dark_mode' }}
      </mat-icon>
    </button>
  `,
})
export class ThemeToggle {
  private readonly themeService = inject(ThemeService);
  protected readonly theme = this.themeService.theme;

  protected toggle(): void {
    this.themeService.toggle();
  }
}
