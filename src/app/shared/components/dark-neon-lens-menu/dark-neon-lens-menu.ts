import { Component } from '@angular/core';
import { GlassMenuBase } from '../glass-menu-base';

/**
 * 2. Dark Neon Lens — lente escura com brilho neon ao redor do item ativo.
 * É o menu escolhido para o projeto; os outros 5 estilos são alternativas.
 * A cor do neon é controlada por --glass-accent-2 (principal) e
 * --glass-accent (brilho externo) no elemento hospedeiro.
 */
@Component({
  selector: 'app-dark-neon-lens-menu',
  templateUrl: './dark-neon-lens-menu.html',
  styleUrl: './dark-neon-lens-menu.scss',
})
export class DarkNeonLensMenu extends GlassMenuBase {}
