import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria, JUEGOS, Juego, getCategoriaLabel } from '../juegos-data';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html'
})
export class CategoryComponent {
  categoriaId!: Categoria;
  categoriaLabel: string = '';
  juegos: Juego[] = [];

  constructor(private route: ActivatedRoute, private router: Router) {
    const catParam = (this.route.snapshot.paramMap.get('categoria') || '').toLowerCase();
    const validCats: Categoria[] = ['estrategia', 'familia', 'fiesta', 'infantil'];

    if (!validCats.includes(catParam as Categoria)) {
      this.router.navigate(['/']);
      return;
    }

    this.categoriaId = catParam as Categoria;
    this.categoriaLabel = getCategoriaLabel(this.categoriaId);
    this.juegos = JUEGOS.filter(j => j.categoria === this.categoriaId);
  }
}
