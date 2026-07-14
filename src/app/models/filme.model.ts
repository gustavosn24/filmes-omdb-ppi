// Cada item retornado dentro do array "Search" quando a consulta é feita com a opção "s"
// Ex.: http://www.omdbapi.com/?apikey=SUACHAVE&s=Batman
export interface Filme {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

// Formato completo da resposta da OMDB quando usamos "s" (busca por lista)
export interface OmdbSearchResponse {
  Search?: Filme[];
  totalResults?: string;
  Response: string; // "True" ou "False"
  Error?: string;   // presente quando Response === "False"
}
