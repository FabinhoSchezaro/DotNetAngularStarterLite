import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

/** Estado vazio honesto (mat-card tracejado + ícone Material). */
@Component({
  selector: 'app-empty-state',
  imports: [MatCardModule, MatIconModule],
  template: `
    <mat-card class="empty-state" appearance="outlined" role="status">
      <mat-card-content>
        <mat-icon class="empty-icon" aria-hidden="true">{{ icon() }}</mat-icon>
        <p class="empty-title">{{ title() }}</p>
        @if (description()) {
          <p class="empty-description">{{ description() }}</p>
        }
        <div class="empty-actions"><ng-content /></div>
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .empty-state {
      text-align: center;
      border-style: dashed;
      border-color: var(--border);
      border-radius: var(--radius);
      background: transparent;
      color: var(--text-muted);
    }
    mat-card-content {
      padding: 36px 20px;
    }
    .empty-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
      color: var(--neon);
      opacity: 0.85;
    }
    .empty-title {
      margin: 8px 0 6px;
      color: var(--text);
      font-weight: 600;
      font-size: 17px;
    }
    .empty-description {
      margin: 0 0 16px;
    }
    .empty-actions {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
  `,
})
export class EmptyState {
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly icon = input<string>('inbox');
}
