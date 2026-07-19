import { Component } from '@angular/core';
import { BuscaFilmeComponent } from './components/busca-filme/busca-filme.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BuscaFilmeComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'omdb-app';
}