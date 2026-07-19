// Representa cada item retornado dentro do array "Search"
// quando consultamos a API OMDB com o parâmetro s= (search/lista)
export interface Filme {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string; // URL do poster, ou "N/A" quando não existe
}

// Representa o objeto raiz retornado pela API quando usamos s=
// Ex: { Search: [ {...}, {...} ], totalResults: "10", Response: "True" }
export interface OmdbSearchResponse {
  Search?: Filme[];
  totalResults?: string;
  Response: string; // "True" ou "False"
  Error?: string;   // presente quando Response === "False"
}
