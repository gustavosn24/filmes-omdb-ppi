import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmeService } from '../../services/filme.service';
import { Filme } from '../../models/filme.model';

@Component({
  selector: 'app-busca-filme',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './busca-filme.component.html',
  styleUrls: ['./busca-filme.component.css']
})
export class BuscaFilmeComponent {

  tituloBusca: string = '';
  filmes: Filme[] = [];
  carregando: boolean = false;
  mensagemErro: string = '';
  jaBuscou: boolean = false;

  constructor(private filmeService: FilmeService) { }

  pesquisar(): void {
    const titulo = this.tituloBusca.trim();

    if (!titulo) {
      this.mensagemErro = 'Digite o nome de um filme para buscar.';
      this.filmes = [];
      return;
    }

    this.carregando = true;
    this.mensagemErro = '';
    this.jaBuscou = true;

    this.filmeService.buscarFilmes(titulo).subscribe({
      next: (resposta) => {
        this.carregando = false;

        if (resposta.Response === 'True' && resposta.Search) {
          this.filmes = resposta.Search;
        } else {
          this.filmes = [];
          this.mensagemErro = resposta.Error || 'Nenhum filme encontrado.';
        }
      },
      error: (erro) => {
        this.carregando = false;
        this.filmes = [];
        this.mensagemErro = 'Erro ao consultar a API OMDB. Tente novamente.';
        console.error(erro);
      }
    });
  }
}
