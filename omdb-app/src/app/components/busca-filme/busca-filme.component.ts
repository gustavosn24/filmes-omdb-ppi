import { Component, signal } from '@angular/core';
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

  filmes = signal<Filme[]>([]);
  carregando = signal(false);
  mensagemErro = signal('');
  jaBuscou = signal(false);

  constructor(private filmeService: FilmeService) { }

  pesquisar(): void {
    const titulo = this.tituloBusca.trim();

    if (!titulo) {
      this.mensagemErro.set('Digite o nome de um filme para buscar.');
      this.filmes.set([]);
      return;
    }

    this.carregando.set(true);
    this.mensagemErro.set('');
    this.jaBuscou.set(true);

    this.filmeService.buscarFilmes(titulo).subscribe({
      next: (resposta) => {
        this.carregando.set(false);

        if (resposta.Response === 'True' && resposta.Search) {
          this.filmes.set(resposta.Search);
        } else {
          this.filmes.set([]);
          this.mensagemErro.set(resposta.Error || 'Nenhum filme encontrado.');
        }
      },
      error: (erro) => {
        this.carregando.set(false);
        this.filmes.set([]);
        this.mensagemErro.set('Erro ao consultar a API OMDB. Tente novamente.');
        console.error(erro);
      }
    });
  }
}