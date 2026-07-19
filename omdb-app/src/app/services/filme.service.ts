import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OmdbSearchResponse } from '../models/filme.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {

  private readonly apiUrl = environment.omdbBaseUrl;
  private readonly apiKey = environment.omdbApiKey;

  constructor(private http: HttpClient) { }

  /**
   * Busca uma LISTA de filmes na OMDB usando o parâmetro "s" (search),
   * diferente do parâmetro "t" (title) que retorna um único filme exato.
   *
   * Exemplo de retorno da API para s=Batman:
   * {
   *   "Search": [
   *     { "Title": "Batman Begins", "Year": "2005", "imdbID": "tt0372784", "Type": "movie", "Poster": "https://..." },
   *     ...
   *   ],
   *   "totalResults": "745",
   *   "Response": "True"
   * }
   */
  buscarFilmes(titulo: string): Observable<OmdbSearchResponse> {
    const params = new HttpParams()
      .set('apikey', this.apiKey)
      .set('s', titulo);

    return this.http.get<OmdbSearchResponse>(this.apiUrl, { params });
  }
}
