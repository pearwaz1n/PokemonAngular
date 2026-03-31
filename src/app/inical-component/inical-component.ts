import { Component, OnInit, signal } from '@angular/core';
import { Pokemon } from '../pokemon';
import { PokeService } from '../services/pokeapi/service';

@Component({
  selector: 'app-inical-component',
  standalone: false,
  templateUrl: './inical-component.html',
  styleUrls: ['./inical-component.css'],
})
export class InicalComponent implements OnInit {
  pokemons = signal<Pokemon[]>([]);

  constructor(private service: PokeService) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.service.getPokemons().subscribe({
      next: json => this.pokemons.set(json)
    });
  }
}
