import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  categorias = [
    {
      id: 'estrategia',
      titulo: 'Estrategia',
      descripcion: 'Juegos para pensar varias jugadas por delante.',
      imagen: 'assets/img/estrategia.svg'
    },
    {
      id: 'familia',
      titulo: 'Familia',
      descripcion: 'Ideales para jugar con grandes y pequeños.',
      imagen: 'assets/img/familia.svg'
    },
    {
      id: 'fiesta',
      titulo: 'Fiesta',
      descripcion: 'Risas aseguradas para grupos y reuniones.',
      imagen: 'assets/img/fiesta.svg'
    },
    {
      id: 'infantil',
      titulo: 'Infantil',
      descripcion: 'Aprender jugando para los más pequeños.',
      imagen: 'assets/img/infantil.svg'
    }
  ];
}
