import { computed, Directive, input, model, output } from '@angular/core';
import { DEFAULT_GLASS_ITEMS, GlassMenuItem } from './glass-menu-item';

/**
 * Lógica compartilhada dos menus glass.
 * Cada componente concreto estende esta classe e só define template + estilos.
 *
 * Uso:
 *   <app-dark-neon-lens-menu
 *     [items]="meusItens"
 *     [(activeId)]="abaAtual"
 *     (selected)="aoSelecionar($event)" />
 */
@Directive()
export abstract class GlassMenuBase {
  /** Itens do menu. Se omitido, usa Home/Likes/Create/Profile/Alerts. */
  readonly items = input<GlassMenuItem[]>(DEFAULT_GLASS_ITEMS);

  /** Id do item ativo (two-way binding com [(activeId)]). */
  readonly activeId = model<string>('home');

  /** Emitido a cada troca de item, com o item selecionado. */
  readonly selected = output<GlassMenuItem>();

  /** Índice do item ativo (0 se o id não existir na lista). */
  readonly activeIndex = computed(() => {
    const index = this.items().findIndex((item) => item.id === this.activeId());
    return index >= 0 ? index : 0;
  });

  select(item: GlassMenuItem): void {
    if (item.id === this.activeId()) return;
    this.activeId.set(item.id);
    this.selected.emit(item);
  }

  isActive(item: GlassMenuItem): boolean {
    return item.id === this.activeId();
  }
}
