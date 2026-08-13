# Rei do Filét & Pizzaria 506 — Direção visual, UX e SEO local

**Status:** pronto para demonstração e implementação em Next.js 15 com CSS puro.

## 1. Tese criativa

**Assunto:** uma casa tradicional de filé e pizza no Jardim Esplanada, São José dos Campos.  
**Público:** famílias, casais e executivos locais.  
**Trabalho principal da landing:** transformar familiaridade local em decisão de visita, deixando o endereço como ação inequívoca.

### Conceito: “O corte e o círculo”

A direção não usa a estética de steakhouse escura com acento genérico nem a paleta creme/terracota. Ela parte de dois gestos físicos do cardápio:

- **o corte:** tipografia condensada, vertical e direta, como faca e chapa;
- **o círculo:** pizza, prato e mesa, representados por composições circulares irregulares.

O resultado é uma identidade de **cartaz de bairro contemporâneo**: azul-petróleo profundo, amarelo milho e ilustrações gráficas próprias. É quente sem ser rústico; tradicional sem parecer nostálgico demais.

### Assinatura visual

O hero usa uma “chapa editorial”: um filé abstrato sobre prato e linhas de grelha, dentro de um círculo amarelo irregular. O selo **506 / desde 1981** continua o vocabulário no bloco do endereço. Esses elementos são vetoriais em CSS, portanto não dependem de banco de imagens ou fotos genéricas.

## 2. Sistema visual

| Token | Cor | Uso |
|---|---:|---|
| Night | `#071D27` | hero e fechamento; fundo de contraste alto |
| Ink | `#112B36` | texto escuro e ilustrações |
| Ocean | `#0D5263` | seções institucionais, links e rodapé |
| Maize | `#F2BD46` | selo, foco, arte e ênfase |
| Shell | `#F6F1E8` | fundo de leitura, sem o tom creme/terracota tradicional |

**Tipografia Google Fonts**

- **Barlow Condensed** (500–800): marca, H1, nomes dos pratos e informações compactas. A largura comprimida remete aos letreiros de restaurante e cria ritmo próprio.
- **Lora** (400–700): mensagens de acolhimento e títulos institucionais. Traz memória e mesa sem recorrer a serifas de luxo previsíveis.
- **Work Sans** (400–700): navegação, endereço e microcopy, priorizando legibilidade em tela pequena.

## 3. Arquitetura e wireframe mobile-first

```text
[skip link]
[marca Rei do Filét 506]                 [atalho: Av. São João]

[SJC · desde 1981]
UMA CASA
PARA VOLTAR
SEMPRE.
[texto de contexto]
[Conheça a casa ↓]
                          [chapa editorial: filé + grelha]
[Filé · Pizza · Esplanada]

[A CASA]
Não é só sobre pedir. É sobre escolher a mesa de sempre.
[história curta] [Encontre o 506 →]

[DOIS CLÁSSICOS]
Escolha o seu ritual.
[card FILÉ: ilustração + contexto]
[card PIZZA: ilustração + contexto]

[SELO 506 / DESDE 1981]
[O ENDEREÇO É PARTE DA HISTÓRIA]
No caminho de quem conhece São José.
[endereço completo] [Ver no mapa ↗]

[fechamento] O seu lugar à mesa está aqui. [Como chegar →]
[rodapé]
```

### Jornada e decisões de UX

1. **Reconhecimento imediato:** marca, especialidade e cidade aparecem na primeira dobra; o endereço está acessível no topo.
2. **Afinidade antes de conversão:** a seção “A Casa” explica por que o 506 é uma escolha recorrente, sem inventar avaliações ou promessas.
3. **Orientação por intenção:** filé e pizza são dois caminhos de reconhecimento, não um cardápio fictício.
4. **Ação local:** o CTA final e o link do endereço levam ao Maps com a busca preenchida. Não há botão de WhatsApp, pedido ou reserva porque os dados/fluxos reais não foram fornecidos.

### Interações e estados

- Links recebem mudança sutil de cor/borda no hover; o foco de teclado é sempre visível em amarelo.
- O cabeçalho inclui link “Pular para o conteúdo”.
- Em mobile, os dois pratos viram blocos empilhados; o endereço não exige zoom nem mapa embutido.
- `prefers-reduced-motion` desabilita transições e rolagem suave.
- Estado de dados não fornecidos: omitir controles de contato/reserva em vez de mostrar uma ação quebrada. Quando o restaurante disponibilizar canal oficial, acrescentar CTA textual com rótulo específico (ex.: “Pedir pelo WhatsApp”).

### Critérios de aceite de acessibilidade

- Um único H1 e hierarquia sem saltos de títulos;
- foco visível, skip link, área clicável apropriada e links com nomes compreensíveis;
- contraste projetado para texto em Night/Shell e Ocean/Shell; validar no navegador após qualquer troca de cor/foto;
- não depender de cor como única indicação e respeitar redução de movimento;
- ilustrações decorativas excluídas da leitura assistiva; arte principal recebe descrição curta.

## 4. SEO local / GEO

### Metadados implementados

- **Title:** `Rei do Filét & Pizzaria 506 | São José dos Campos`
- **Meta description:** `Rei do Filét & Pizzaria 506: tradição em filé e pizza desde 1981, no Jardim Esplanada, em São José dos Campos.`
- `lang="pt-BR"`, canonical relativo `/`, Open Graph em `pt_BR` e `robots` index/follow.

### Mapa de intenção

| Consulta/intenção | Página | Sinal on-page |
|---|---|---|
| rei do filet / rei do filét 506 | `/` | marca no title, H1, schema e conteúdo |
| restaurante no Jardim Esplanada | `/` | bairro e endereço visíveis |
| filé em São José dos Campos | `/` | title, copy e `servesCuisine` |
| pizzaria em São José dos Campos | `/` | title, copy e `servesCuisine` |

Não há estimativa de volume, ranking ou tráfego: Search Console e Analytics não foram disponibilizados.

### JSON-LD Restaurant implementado

No `app/page.tsx`, o JSON-LD declara apenas:

- nome e grafia alternativa `Rei do Filet`;
- fundação em 1981;
- cozinhas: filé e pizza;
- endereço postal; e
- área atendida: São José dos Campos.

Foram **deliberadamente omitidos** `telephone`, `openingHours`, `priceRange`, `url`, `sameAs`, `image`, `geo`, avaliações, menu e `acceptsReservations`, pois não há fonte oficial confirmada no briefing. Antes de publicar em produção, validar o markup no Rich Results Test/Schema Validator e acrescentar somente dados oficiais e mantidos pelo restaurante.

### Implementação técnica recomendada após domínio real

1. Trocar canonical relativo por URL absoluta do domínio e preencher `metadataBase` em `app/layout.tsx`.
2. Criar `app/robots.ts` e `app/sitemap.ts`; submeter o sitemap ao Google Search Console.
3. Verificar o domínio, configurar perfil do Google Business e manter NAP idêntico (nome, endereço, telefone oficial).
4. Usar foto original otimizada em WebP/AVIF no hero, com dimensão explícita, `alt` descritivo e sem atrasar LCP.
5. Medir cliques em “Ver no mapa”, “Como chegar” e futuros CTAs oficiais como eventos de conversão.

## 5. Evidências e limites

**Fatos usados**

- Briefing: fundação em 1981; filé e pizza; Av. São João, 506; Jardim Esplanada; São José dos Campos.
- Busca pública (13 ago. 2026): Tripadvisor, Rappi e Solutudo retornaram o endereço. Tripadvisor e Solutudo indicaram CEP `12242-840`; Rappi exibiu `12242-000`. A implementação usa `12242-840`, mas o CEP deve ser confirmado com o negócio antes da produção.
- Busca pública (Wanderlog): descreve atividade desde 1981 e destaque para filé mignon; a data também veio do briefing.

**Riscos**

- Diretórios de terceiros divergem no CEP; validar NAP e todas as informações comerciais no Google Business/contato oficial.
- Este protótipo não contém imagem, telefone, horário, pedido ou reservas confirmados. Inserir esses dados sem confirmação cria risco de SEO local e fricção de UX.
- A meta não pode ser validada em SERP, nem impacto orgânico mensurado, sem URL pública e Search Console.

## 6. Arquivos de implementação

- `app/layout.tsx`: fontes, `lang`, metadados globais.
- `app/page.tsx`: arquitetura semântica, conteúdo, JSON-LD Restaurant e link de rota no Maps.
- `app/page.module.css`: tokens, layout responsivo, ilustrações e requisitos de interação.
- `app/globals.css`: reset global mínimo.

## Próximo passo

Apresentar o protótipo ao restaurante, validar NAP/horários/canais oficiais e realizar uma sessão curta de teste com 3 pessoas locais: encontrar endereço, distinguir filé de pizza e identificar como chegar. Em seguida, substituir a arte do hero por fotografia própria otimizada, preservando a assinatura gráfica.
