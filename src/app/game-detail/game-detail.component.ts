import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JUEGOS, Juego, getCategoriaLabel } from '../juegos-data';

@Component({
  selector: 'app-game-detail',
  templateUrl: './game-detail.component.html'
})
export class GameDetailComponent {
  juego?: Juego;
  categoriaLabel: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.juego = JUEGOS.find(j => j.id === id);

    if (!this.juego) {
      this.router.navigate(['/']);
      return;
    }

    this.categoriaLabel = getCategoriaLabel(this.juego.categoria);
  }

  volverCategoria(): void {
    if (!this.juego) {
      this.router.navigate(['/']);
      return;
    }
    this.router.navigate(['/categoria', this.juego.categoria]);
  }
}
