# Imagens do site — Red Wolves

Esta pasta organiza todas as fotografias usadas no portal. **Nenhuma imagem é
exibida automaticamente**: cada foto precisa ser referenciada em
`js/data.js` ou no HTML da página correspondente.

## Estrutura de pastas

| Pasta | Uso |
|---|---|
| `equipe/` | Fotos da equipe: membros, treinamentos, momentos do grupo |
| `projetos/` | Fotos dos projetos (ex.: `drol-01.jpg` para o D.R.O.L.) |
| `competicoes/` | Fotos de competições (OBR, torneios, olimpíadas) |
| `eventos/` | Fotos de apresentações e eventos científicos |
| `foguetes/` | Fotos da construção e do lançamento de foguetes |
| `galeria/` | Fotos gerais exibidas na seção Galeria do site |

## Como adicionar fotos

### Galeria
Edite o array `GALERIA` em `js/data.js`:

```js
{
  src: 'galeria/minha-foto.jpg',   // caminho relativo a assets/images/
  legenda: 'Descrição da foto',
  categoria: 'equipe',            // competicoes | projetos | treinamentos |
                                   // eventos | foguetes | equipe | outros
}
```

### Projeto (ex.: D.R.O.L.)
Coloque a foto em `projetos/` e informe o caminho no campo `imagem` do
projeto em `js/data.js`:

```js
imagem: 'projetos/drol-01.jpg',
```

### Espaços reservados
Enquanto não houver foto, o site exibe automaticamente um espaço reservado
com o nome da seção (ex.: "Imagem da equipe", "Foto do projeto"). Basta
adicionar a imagem e preencher o campo correspondente — o layout se ajusta.

## Convenção de nomes

Use nomes descritivos e organizados, por exemplo:

- `obr-2025-spike.jpg`
- `drol-prototipo-01.jpg`
- `foguete-lancamento-araras.jpg`
- `treinamento-arduino-02.jpg`

Prefira JPG/WebP para fotos e PNG para imagens com transparência.
Comprimir imagens grandes antes de enviar (o site carrega mais rápido).

## Fotos já disponíveis

As fotos `equipe-atividade-01.jpg` e `equipe-atividade-02.jpg` nesta pasta
são registros reais da equipe e podem ser usadas quando desejado.
