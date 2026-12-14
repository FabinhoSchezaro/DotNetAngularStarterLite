import { Component, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

/** Loading padrão (mat-progress-spinner) com rótulo acessível. */
@Component({
  selector: 'app-loading-spinner',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="spinner-wrap" role="status" aria-live="polite">
      <mat-progress-spinner mode="indeterminate" [diameter]="28" />
      <span>{{ label() }}</span>
    </div>
  `,
  styles: `
    .spinner-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 40px 16px;
      color: var(--text-muted);
    }
  `,
})
export class LoadingSpinner {
  readonly label = input<string>('Carregando…');
}
