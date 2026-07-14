import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { OmdbSearchResponse } from '../models/filme.model';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {

  private readonly apiUrl = environment.omdbApiUrl;
  private readonly apiKey = environment.omdbApiKey;

  constructor(private http: HttpClient) { }

  // Consulta a OMDB usando a opção "s" (search), que retorna uma LISTA de filmes
  // que combinam com o título informado, ao invés de um único filme (opção "t").
  buscarFilmes(titulo: string): Observable<OmdbSearchResponse> {
    const params = new HttpParams()
      .set('apikey', this.apiKey)
      .set('s', titulo);

    return this.http.get<OmdbSearchResponse>(this.apiUrl, { params });
  }
}
