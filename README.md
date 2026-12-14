# Template Angular Lite + .NET (versão gratuita)

Versão **gratuita e limitada** do template Angular que se comunica com a
API do **DotNetApiStarter** (.NET 10): login JWT funcionando, shell
responsivo com menu mobile **Dark Neon Lens**, **dark mode e light
mode** e uma lista de produtos **somente leitura** consumindo a API de
verdade. A interface usa **Angular Material** como biblioteca de
componentes (somente ela), tematizada para combinar com o Dark Neon
Lens nos dois modos.

A ideia desta versão é você rodar, sentir a qualidade da base e ver a
integração funcionando de ponta a ponta — sem pagar nada. O dashboard,
o CRUD completo e a suíte de testes fazem parte da **versão completa**
(veja a tabela comparativa abaixo).

> Este template é o par frontend da API. Ele não altera a API: consome
> exatamente os endpoints que ela já expõe.

## O que a versão lite tem

- **Angular 22** com componentes standalone, signals e lazy loading por rota
- **Angular Material 22** (+ CDK) como única biblioteca de componentes,
  com tema M3 combinando com o Dark Neon Lens no dark e no light
- **Login JWT** contra `POST /api/auth/login`, com validação, mostrar/
  ocultar senha e erro amigável. **Não há cadastro pela tela**: a API
  não tem endpoint de registro, o usuário é criado direto no banco por
  quem administra o sistema — a tela de login avisa isso
- **Shell responsivo**: sidebar Material no desktop e menu **Dark Neon
  Lens** fixo embaixo no mobile, com item ativo derivado da rota
- **Dark/light** com preferência salva e respeito ao tema do sistema
  na primeira visita
- **Lista de produtos somente leitura** (`GET /api/products`) em tabela
  Material, com estados de carregando, vazio e erro (com tentar de novo)
- Guards e interceptors funcionais: JWT anexado só nas chamadas da API,
  401 encerra a sessão e volta para o login, erros da API normalizados
  nos dois formatos que ela retorna
- TypeScript **strict** (+ `strictTemplates`), modelos tipados dos DTOs
- Acessibilidade: labels, foco visível, `aria-label` nos botões de
  ícone, `prefers-reduced-motion`

## Lite × completa

| Recurso | Lite (gratuita) | Completa |
| --- | :---: | :---: |
| Login JWT + guards + interceptors | ✅ | ✅ |
| Shell responsivo + Dark Neon Lens no mobile | ✅ | ✅ |
| Dark mode e light mode | ✅ | ✅ |
| Angular Material tematizado | ✅ | ✅ |
| Lista de produtos | Somente leitura (primeiros 10) | Completa, com busca e paginação de servidor |
| Dashboard com dados reais e cards de resumo | — | ✅ |
| Criar, editar e excluir produtos (CRUD) | — | ✅ |
| Formulário validado com erros por campo da API | — | ✅ |
| Diálogo de confirmação e feedback em snackbar | — | ✅ |
| Suíte de testes unitários das regras de negócio | — | ✅ |
| Atualizações e suporte | — | ✅ |

Quer a versão completa? Entre na **lista de espera** para saber quando
ela estiver disponível:
<https://muse.ai/s/lista-de-espera-template-backend-net-axd6xhhhkkxfxgk/bmMYnJf7T9w5-UBRMAyBylguADYSMPT3CsYAPVowW_0>

## Como rodar junto com a API .NET

Pré-requisitos: Node 20+ e a API .NET rodando com banco configurado e um
usuário criado direto no banco (a API não tem endpoint de registro).

```bash
# 1) Suba a API (na pasta do DotNetApiStarter)
dotnet run --project src/Api
# API em http://localhost:5112 (perfil "http"), Swagger em /swagger

# 2) Suba o frontend (nesta pasta)
npm install
npm start
# Angular em http://localhost:4200
```

Faça login com o usuário criado no banco da API e abra **Produtos**:
se houver produtos cadastrados, eles aparecem na tabela. Para cadastrar
um produto de teste nesta versão, use o Swagger da API
(`POST /api/products`) — na versão completa o cadastro é feito direto
na tela.

### CORS — já configurado na API

O DotNetApiStarter já vem com a política de CORS **`Frontend`**
configurada, liberando `http://localhost:4200` por padrão em
`Cors:AllowedOrigins` no `appsettings.json` da API. Em produção, troque
pela origem real do frontend ou configure por variável de ambiente:
`Cors__AllowedOrigins__0="https://app.seudominio.com"`. Nunca use `*`
com autenticação.

**Proxy de desenvolvimento (alternativa).** Este projeto também traz
`src/proxy.conf.json` apontando `/api` para `http://localhost:5112`.
Para usar, troque `apiBaseUrl` para `''` (vazio) em
`src/environments/environment.development.ts` e rode `npm start`. Isso
funciona só em desenvolvimento e não é necessário com o CORS padrão.

### Trocar a URL da API

- Desenvolvimento: `src/environments/environment.development.ts`
  (padrão `http://localhost:5112`)
- Produção: `src/environments/environment.ts` (troque o placeholder
  `https://api.seudominio.com.br` pela URL pública da sua API)

## Estrutura

```
src/app/
  core/        guards, interceptors, modelos tipados e serviços
               (auth, produtos somente leitura, tema, token)
  features/    auth/login, home (boas-vindas), products (lista)
  layout/      shell responsivo (sidebar desktop + Dark Neon Lens mobile)
  shared/      componentes reutilizáveis (menu Dark Neon Lens,
               page-header, empty-state, loading-spinner, theme-toggle)
src/environments/   URL da API por ambiente
src/styles.scss     tema Material (M3) + variáveis dark/light e do menu
```

## Tema e cores

O tema do Material é configurado com `mat.theme()` em
`src/styles.scss`, com paletas violeta + ciano: dark padrão com
superfícies azul-marinho e primária violeta neon, light com superfícies
claras e violeta profundo com contraste. O botão de alternar tema troca
os componentes Material e as variáveis próprias (`--bg`, `--text`,
`--glass-*` do menu) juntos. Para mudar as cores, ajuste as paletas e
os overrides do `mat.theme()` e as variáveis neon no mesmo arquivo.

> Fontes e ícones (Roboto e Material Icons) são carregados do Google
> Fonts no `index.html`. Para rodar sem internet, baixe os arquivos e
> aponte os links para eles.

## O que esta versão não tem (de propósito)

Dashboard, CRUD de produtos, busca, paginação, diálogos, snackbars e
testes unitários são da **versão completa** — não é código quebrado nem
funcionalidade escondida, é o recorte da versão gratuita. Cadastro de
usuário pela tela não existe em nenhuma das duas, porque a API não tem
endpoint de registro.
