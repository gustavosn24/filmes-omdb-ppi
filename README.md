# Filmes OMDB

Aplicação Angular para consulta de uma **lista de filmes** na API [OMDb](https://www.omdbapi.com/), usando o parâmetro `s` (search) ao invés do `t` (title).

## Como funciona

1. O usuário digita um título (ou parte dele) em uma caixa de texto.
2. Ao clicar em "Buscar" (ou pressionar Enter), o `FilmeService` faz uma requisição HTTP para:

   ```
   https://www.omdbapi.com/?apikey=SUACHAVEDEAPI&s=TituloDigitado
   ```

3. A OMDB retorna um JSON no formato:

   ```json
   {
     "Search": [
       {
         "Title": "Batman Begins",
         "Year": "2005",
         "imdbID": "tt0372784",
         "Type": "movie",
         "Poster": "https://..."
       }
     ],
     "totalResults": "236",
     "Response": "True"
   }
   ```

4. O array `Search` é exibido na tela em formato de cards, mostrando pôster, título, ano e tipo.

## Configurando a chave da API

1. Gere sua chave gratuita em: https://www.omdbapi.com/apikey.aspx (opção FREE)
2. Confirme pelo e-mail recebido.
3. Abra o arquivo `src/environments/environment.ts` e substitua:

   ```ts
   omdbApiKey: 'SUA_CHAVE_AQUI',
   ```

   pela chave recebida por e-mail.

## Estrutura principal

```
src/app/
├── models/
│   └── filme.model.ts      # Interfaces Filme e OmdbSearchResponse
├── services/
│   └── filme.service.ts    # FilmeService (HttpClient -> OMDB, opção 's')
├── app.component.ts        # Lógica do formulário e da listagem
├── app.component.html      # Template (form + grid de cards)
└── app.component.scss      # Estilos
```

## Rodando o projeto

```bash
npm install
ng serve
```

Acesse http://localhost:4200/
