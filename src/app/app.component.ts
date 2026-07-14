import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmeService } from './services/filme.service';
import { Filme } from './models/filme.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  titulo = '';
  filmes: Filme[] = [];
  carregando = false;
  mensagemErro = '';
  buscaRealizada = false;

  constructor(private filmeService: FilmeService) { }

  buscarFilmes(): void {
    const tituloBusca = this.titulo.trim();

    if (!tituloBusca) {
      this.mensagemErro = 'Digite o título de um filme para buscar.';
      this.filmes = [];
      this.buscaRealizada = false;
      return;
    }

    this.carregando = true;
    this.mensagemErro = '';
    this.buscaRealizada = false;

    this.filmeService.buscarFilmes(tituloBusca).subscribe({
      next: (resposta) => {
        this.carregando = false;
        this.buscaRealizada = true;

        if (resposta.Response === 'True' && resposta.Search) {
          this.filmes = resposta.Search;
        } else {
          this.filmes = [];
          this.mensagemErro = resposta.Error || 'Nenhum filme encontrado.';
        }
      },
      error: () => {
        this.carregando = false;
        this.buscaRealizada = true;
        this.filmes = [];
        this.mensagemErro = 'Ocorreu um erro ao consultar a API. Verifique sua conexão ou a chave de API.';
      }
    });
  }
}
