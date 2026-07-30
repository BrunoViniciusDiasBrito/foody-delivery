# Plano de Execução — Mini Rastreador de Pedidos

## 1. Informações gerais

**Projeto:** Mini Rastreador de Pedidos
**Início do planejamento:** 30/07/2026
**Prazo final:** 03/08/2026 às 23:59
**Modelo de execução:** Desenvolvedor único
**Estimativa total:** 12 a 15 horas
**Objetivo:** Entregar uma aplicação funcional com autenticação, API REST para gerenciamento de pedidos e interface React para operação básica.

---

# 2. Visão do produto

Construir uma versão simplificada de um sistema de delivery em que usuários autenticados possam:

* Cadastrar-se;
* Fazer login;
* Criar pedidos;
* Visualizar pedidos;
* Consultar os detalhes de um pedido;
* Atualizar o status de um pedido;
* Acompanhar o estado atual de cada pedido.

O foco deve estar em:

* Funcionamento;
* Organização do código;
* Segurança mínima;
* Clareza das decisões técnicas;
* Facilidade de execução;
* Histórico de desenvolvimento no Git.

---

# 3. Escopo do MVP

## 3.1 Funcionalidades obrigatórias

### Autenticação

* Cadastro com nome, e-mail e senha;
* Login com e-mail e senha;
* Senhas armazenadas de forma segura;
* Geração de token de autenticação;
* Proteção das rotas de pedidos;
* Resposta `401 Unauthorized` para acessos sem autenticação.

### Pedidos

* Criar pedido;
* Listar todos os pedidos;
* Buscar pedido por ID;
* Atualizar status;
* Persistir cliente, itens, endereço e status;
* Validar os valores possíveis do status.

### Front-end

* Tela de cadastro;
* Tela de login;
* Listagem dos pedidos;
* Formulário de criação de pedido;
* Exibição do status atual;
* Integração com a API autenticada.

### Entrega técnica

* Repositório Git;
* Histórico de commits;
* README com instruções;
* Banco SQLite ou equivalente;
* Projeto executável localmente.

---

# 4. Fora do escopo

Para evitar excesso de desenvolvimento no prazo disponível, não fazem parte do MVP:

* Rastreamento em mapa;
* Geolocalização;
* Pagamentos;
* Notificações push;
* WebSocket;
* Atualização em tempo real;
* Cadastro de entregadores;
* Controle de estoque;
* Recuperação de senha;
* Confirmação de e-mail;
* Perfis administrativos complexos;
* Deploy obrigatório em produção;
* Aplicação mobile;
* Design system completo.

Esses itens poderão ser mencionados no README como possíveis evoluções.

---

# 5. Decisões técnicas recomendadas

## Back-end

* Java 21;
* Spring Boot;
* Spring Web;
* Spring Data JPA;
* Spring Security;
* JWT;
* BCrypt;
* Bean Validation;
* SQLite;
* Maven;
* Swagger/OpenAPI;
* JUnit e Mockito para testes essenciais.

## Front-end

* React;
* TypeScript;
* Vite;
* React Router;
* Axios;
* React Hook Form;
* Zod, opcionalmente;
* CSS Modules, CSS simples ou Tailwind CSS.

## Controle de versão

* Git;
* GitHub;
* Commits convencionais;
* Branch principal `main`;
* Branch opcional `develop`, caso não aumente a complexidade.

Para este desafio, trabalhar diretamente em branches pequenas por funcionalidade também é suficiente:

```text
feature/authentication
feature/orders-api
feature/react-auth
feature/react-orders
docs/readme
```

---

# 6. Modelo de domínio

## Usuário

| Campo     | Tipo         | Regra                  |
| --------- | ------------ | ---------------------- |
| id        | Long ou UUID | Identificador único    |
| name      | String       | Obrigatório            |
| email     | String       | Obrigatório e único    |
| password  | String       | Armazenado como hash   |
| createdAt | DateTime     | Gerado automaticamente |

## Pedido

| Campo           | Tipo         | Regra                          |
| --------------- | ------------ | ------------------------------ |
| id              | Long ou UUID | Identificador único            |
| customerName    | String       | Obrigatório                    |
| deliveryAddress | String       | Obrigatório                    |
| status          | OrderStatus  | Inicia como `RECEBIDO`         |
| items           | Lista        | Deve conter pelo menos um item |
| createdAt       | DateTime     | Gerado automaticamente         |
| updatedAt       | DateTime     | Atualizado automaticamente     |

## Item do pedido

| Campo    | Tipo         | Regra                     |
| -------- | ------------ | ------------------------- |
| id       | Long ou UUID | Identificador único       |
| name     | String       | Obrigatório               |
| quantity | Integer      | Maior que zero            |
| order    | Order        | Relacionamento com pedido |

O preço não é obrigatório no enunciado. Ele deve ser evitado no MVP para não criar regras adicionais desnecessárias.

## Status

```java
public enum OrderStatus {
    RECEBIDO,
    EM_PREPARO,
    SAIU_PARA_ENTREGA,
    ENTREGUE,
    CANCELADO
}
```

---

# 7. Contrato mínimo da API

## Autenticação

### Cadastrar usuário

```http
POST /api/auth/register
```

Exemplo:

```json
{
  "name": "Bruno Brito",
  "email": "bruno@email.com",
  "password": "senhaSegura123"
}
```

Critérios:

* Nome obrigatório;
* E-mail válido;
* E-mail não pode estar cadastrado;
* Senha com tamanho mínimo;
* Senha salva com BCrypt;
* Retornar `201 Created`.

### Login

```http
POST /api/auth/login
```

Exemplo:

```json
{
  "email": "bruno@email.com",
  "password": "senhaSegura123"
}
```

Resposta:

```json
{
  "token": "jwt-token",
  "tokenType": "Bearer"
}
```

Critérios:

* Validar credenciais;
* Retornar token JWT;
* Credenciais inválidas retornam `401 Unauthorized`.

---

## Pedidos

### Criar pedido

```http
POST /api/orders
Authorization: Bearer TOKEN
```

Exemplo:

```json
{
  "customerName": "João da Silva",
  "deliveryAddress": "Rua Central, 100",
  "items": [
    {
      "name": "Hambúrguer",
      "quantity": 2
    },
    {
      "name": "Refrigerante",
      "quantity": 1
    }
  ]
}
```

Critérios:

* Usuário deve estar autenticado;
* Cliente obrigatório;
* Endereço obrigatório;
* Pelo menos um item;
* Quantidade maior que zero;
* Status inicial definido automaticamente como `RECEBIDO`;
* Retornar `201 Created`.

### Listar pedidos

```http
GET /api/orders
Authorization: Bearer TOKEN
```

Critérios:

* Retornar todos os pedidos;
* Incluir ID, cliente, endereço, itens, status e datas;
* Retornar `200 OK`.

### Buscar pedido por ID

```http
GET /api/orders/{id}
Authorization: Bearer TOKEN
```

Critérios:

* Retornar o pedido correspondente;
* Retornar `404 Not Found` quando não existir.

### Atualizar status

```http
PATCH /api/orders/{id}/status
Authorization: Bearer TOKEN
```

Exemplo:

```json
{
  "status": "EM_PREPARO"
}
```

Critérios:

* Aceitar somente os cinco status previstos;
* Retornar o pedido atualizado;
* Retornar `404 Not Found` quando o pedido não existir;
* Retornar `400 Bad Request` para status inválido.

---

# 8. Regras de transição de status

O enunciado não exige explicitamente o bloqueio de transições inválidas. Portanto, existem duas estratégias.

## Estratégia obrigatória para o MVP

Permitir a atualização para qualquer um dos status válidos do enum.

Isso reduz riscos e atende diretamente ao enunciado.

## Melhoria opcional

Implementar as seguintes transições:

```text
RECEBIDO
├── EM_PREPARO
└── CANCELADO

EM_PREPARO
├── SAIU_PARA_ENTREGA
└── CANCELADO

SAIU_PARA_ENTREGA
├── ENTREGUE
└── CANCELADO

ENTREGUE
└── Estado final

CANCELADO
└── Estado final
```

Essa melhoria somente deve ser implementada depois que todo o fluxo obrigatório estiver funcionando.

---

# 9. Backlog priorizado

## Épico 1 — Estrutura inicial

### TASK-01 — Criar repositório e estrutura dos projetos

**Prioridade:** P0 — Crítica
**Estimativa:** 45 minutos

Atividades:

* Criar repositório;
* Criar diretórios `backend` e `frontend`;
* Inicializar Spring Boot;
* Inicializar React com Vite;
* Criar `.gitignore`;
* Criar README inicial.

Critérios de aceite:

* Back-end inicia sem erros;
* Front-end inicia sem erros;
* Primeiro commit publicado.

Commit sugerido:

```text
chore: initialize backend and frontend projects
```

---

## Épico 2 — Autenticação

### TASK-02 — Modelar usuário e persistência

**Prioridade:** P0 — Crítica
**Estimativa:** 45 minutos

Atividades:

* Criar entidade `User`;
* Criar repositório;
* Configurar SQLite;
* Garantir unicidade do e-mail;
* Configurar BCrypt.

Critérios de aceite:

* Usuário pode ser persistido;
* Senha não aparece em texto puro no banco;
* E-mail duplicado é rejeitado.

Commit sugerido:

```text
feat(auth): add user persistence and password encryption
```

### TASK-03 — Implementar cadastro

**Prioridade:** P0 — Crítica
**Estimativa:** 45 minutos

Atividades:

* Criar DTO de cadastro;
* Implementar validações;
* Criar service;
* Criar endpoint;
* Tratar e-mail duplicado.

Critérios de aceite:

* Cadastro válido retorna `201`;
* Dados inválidos retornam `400`;
* E-mail duplicado retorna erro compreensível.

Commit sugerido:

```text
feat(auth): implement user registration
```

### TASK-04 — Implementar login e JWT

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora e 30 minutos

Atividades:

* Configurar Spring Security;
* Criar serviço de JWT;
* Criar filtro de autenticação;
* Implementar login;
* Proteger endpoints de pedidos.

Critérios de aceite:

* Login válido retorna JWT;
* Login inválido retorna `401`;
* Rotas de pedidos não podem ser acessadas sem token;
* Rotas de login e cadastro permanecem públicas.

Commit sugerido:

```text
feat(auth): implement JWT authentication
```

---

## Épico 3 — Gerenciamento de pedidos

### TASK-05 — Criar domínio e persistência de pedidos

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora

Atividades:

* Criar `Order`;
* Criar `OrderItem`;
* Criar `OrderStatus`;
* Criar relacionamentos JPA;
* Criar repositórios;
* Criar DTOs.

Critérios de aceite:

* Pedido e seus itens são persistidos;
* Status inicial é `RECEBIDO`;
* Exclusão ou atualização não gera inconsistência nos itens.

Commit sugerido:

```text
feat(orders): add order domain and persistence
```

### TASK-06 — Criar e listar pedidos

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora

Atividades:

* Criar service;
* Criar endpoint de criação;
* Criar endpoint de listagem;
* Aplicar validações.

Critérios de aceite:

* Pedido válido retorna `201`;
* Lista retorna `200`;
* Itens aparecem corretamente;
* Rotas exigem autenticação.

Commit sugerido:

```text
feat(orders): implement create and list operations
```

### TASK-07 — Buscar pedido e atualizar status

**Prioridade:** P0 — Crítica
**Estimativa:** 45 minutos

Atividades:

* Criar busca por ID;
* Criar atualização de status;
* Tratar pedido inexistente;
* Validar enum.

Critérios de aceite:

* Busca por ID funciona;
* Pedido inexistente retorna `404`;
* Status válido é atualizado;
* Status inválido retorna `400`.

Commit sugerido:

```text
feat(orders): add order details and status update
```

### TASK-08 — Tratamento global de erros

**Prioridade:** P1 — Alta
**Estimativa:** 45 minutos

Atividades:

* Criar `GlobalExceptionHandler`;
* Padronizar respostas de erro;
* Tratar validação;
* Tratar recurso inexistente;
* Tratar conflito de e-mail.

Formato recomendado:

```json
{
  "timestamp": "2026-08-01T10:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "O endereço de entrega é obrigatório",
  "path": "/api/orders"
}
```

Commit sugerido:

```text
feat(api): add global exception handling
```

---

## Épico 4 — Front-end

### TASK-09 — Configurar integração e autenticação

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora e 30 minutos

Atividades:

* Configurar Axios;
* Configurar URL da API;
* Criar interceptor para JWT;
* Criar tela de cadastro;
* Criar tela de login;
* Armazenar token;
* Criar rota protegida;
* Implementar logout.

Critérios de aceite:

* Usuário consegue cadastrar-se;
* Usuário consegue entrar;
* Token é enviado nas requisições;
* Usuário sem token é redirecionado ao login;
* Logout remove a autenticação.

Commit sugerido:

```text
feat(web): implement authentication flow
```

### TASK-10 — Criar listagem de pedidos

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora

Atividades:

* Consumir `GET /api/orders`;
* Exibir cliente;
* Exibir endereço;
* Exibir itens;
* Exibir status;
* Exibir estado de carregamento;
* Exibir lista vazia;
* Exibir erros.

Critérios de aceite:

* Pedidos aparecem após o login;
* Status é facilmente identificado;
* Lista vazia possui mensagem adequada;
* Falha na API não quebra a página.

Commit sugerido:

```text
feat(web): add orders listing page
```

### TASK-11 — Criar formulário de pedido

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora e 30 minutos

Atividades:

* Criar campos de cliente e endereço;
* Permitir adicionar itens;
* Permitir remover itens;
* Informar nome e quantidade;
* Validar formulário;
* Enviar pedido;
* Atualizar listagem após cadastro.

Critérios de aceite:

* É possível criar pedido com múltiplos itens;
* Não é possível enviar pedido sem item;
* Quantidade deve ser maior que zero;
* Após criar, o novo pedido aparece na listagem.

Commit sugerido:

```text
feat(web): implement order creation form
```

### TASK-12 — Atualização de status pelo front-end

**Prioridade:** P1 — Alta
**Estimativa:** 45 minutos

Embora não seja explicitamente exigido no front-end, essa funcionalidade demonstra a integração completa da API.

Atividades:

* Adicionar seletor de status;
* Consumir endpoint de atualização;
* Atualizar pedido na interface;
* Mostrar feedback de sucesso ou erro.

Critérios de aceite:

* Status pode ser alterado sem recarregar a página;
* Interface reflete o novo valor;
* Erros são apresentados ao usuário.

Commit sugerido:

```text
feat(web): allow order status updates
```

---

## Épico 5 — Qualidade e documentação

### TASK-13 — Testes essenciais

**Prioridade:** P1 — Alta
**Estimativa:** 1 hora e 30 minutos

Cobertura mínima recomendada:

* Cadastro de usuário;
* Rejeição de e-mail duplicado;
* Login válido;
* Login inválido;
* Criação de pedido;
* Busca de pedido inexistente;
* Atualização de status;
* Acesso sem autenticação.

Não é necessário buscar cobertura de 100%. O objetivo é demonstrar preocupação com qualidade.

Commit sugerido:

```text
test: add authentication and order service tests
```

### TASK-14 — Swagger e documentação da API

**Prioridade:** P1 — Alta
**Estimativa:** 30 minutos

Atividades:

* Configurar OpenAPI;
* Documentar autenticação Bearer;
* Validar endpoints pelo Swagger.

Commit sugerido:

```text
docs(api): configure OpenAPI documentation
```

### TASK-15 — README e preparação da entrega

**Prioridade:** P0 — Crítica
**Estimativa:** 1 hora

O README deve conter:

* Descrição do desafio;
* Tecnologias utilizadas;
* Requisitos;
* Como executar o back-end;
* Como executar o front-end;
* Como acessar o Swagger;
* Configuração do banco;
* Endpoints;
* Exemplos de credenciais, caso existam;
* Decisões técnicas;
* Limitações;
* Melhorias futuras;
* Evidências ou imagens da aplicação.

Commit sugerido:

```text
docs: complete project setup and usage instructions
```

---

# 10. Distribuição do trabalho por dia

## Quinta-feira — 30/07/2026

**Objetivo:** Estruturar o projeto e eliminar riscos iniciais.

Tempo estimado: 2 horas.

Entregas:

* TASK-01 — Estrutura inicial;
* TASK-02 — Persistência do usuário;
* Configuração preliminar do SQLite;
* Primeiro push para o GitHub.

Resultado esperado:

```text
Back-end e front-end inicializando corretamente.
Banco conectado.
Repositório configurado.
```

---

## Sexta-feira — 31/07/2026

**Objetivo:** Concluir toda a autenticação.

Tempo estimado: 2 a 3 horas.

Entregas:

* TASK-03 — Cadastro;
* TASK-04 — Login e JWT;
* Teste manual do fluxo;
* Rotas protegidas.

Resultado esperado:

```text
Usuário consegue cadastrar-se e autenticar-se.
Endpoints protegidos rejeitam requisições sem token.
```

Não iniciar o front-end antes de a autenticação estar validada pelo Postman, Insomnia ou Swagger.

---

## Sábado — 01/08/2026

**Objetivo:** Concluir a API de pedidos.

Tempo estimado: 3 horas.

Entregas:

* TASK-05 — Domínio de pedidos;
* TASK-06 — Criar e listar;
* TASK-07 — Buscar e atualizar status;
* TASK-08 — Tratamento de erros;
* TASK-14 — Swagger.

Resultado esperado:

```text
Toda a API obrigatória funcionando independentemente do front-end.
```

Ao final do dia, o desafio já deve estar funcional pelo Swagger.

---

## Domingo — 02/08/2026

**Objetivo:** Concluir o front-end e a integração.

Tempo estimado: 3 a 4 horas.

Entregas:

* TASK-09 — Login e cadastro;
* TASK-10 — Listagem;
* TASK-11 — Criação;
* TASK-12 — Atualização de status, caso haja tempo.

Resultado esperado:

```text
Fluxo completo funcionando pela interface React.
```

Fluxo que deve ser validado:

```text
Cadastro
→ Login
→ Listagem vazia
→ Criação de pedido
→ Pedido aparece na lista
→ Atualização de status
→ Logout
```

---

## Segunda-feira — 03/08/2026

**Objetivo:** Validar, documentar e enviar.

Tempo estimado: 2 a 3 horas.

Entregas:

* TASK-13 — Testes essenciais;
* TASK-15 — README;
* Revisão de código;
* Limpeza de arquivos;
* Teste em ambiente limpo;
* Capturas da aplicação;
* Preparação do e-mail.

### Horário interno recomendado

| Horário     | Atividade                       |
| ----------- | ------------------------------- |
| Até 18:00   | Finalizar implementação         |
| 18:00–20:00 | Testes e correções              |
| 20:00       | Congelamento de funcionalidades |
| 20:00–21:30 | README e revisão                |
| 21:30–22:00 | Teste de instalação limpa       |
| Até 22:30   | Envio do desafio                |
| 22:30–23:59 | Margem para imprevistos         |

Não utilizar as últimas horas para adicionar funcionalidades novas.

---

# 11. Priorização MoSCoW

## Must Have — obrigatório

* Cadastro;
* Login;
* Proteção dos endpoints;
* Criar pedido;
* Listar pedidos;
* Buscar pedido por ID;
* Atualizar status;
* SQLite;
* React;
* Tela de listagem;
* Tela de criação;
* Git;
* README funcional.

## Should Have — importante

* Tela de cadastro e login no React;
* Atualização de status no React;
* Swagger;
* Validação de formulário;
* Tratamento padronizado de erros;
* Testes unitários;
* Interface responsiva.

## Could Have — opcional

* Docker Compose;
* Toasts;
* Filtros por status;
* Ordenação;
* Paginação;
* Tema escuro;
* Testes de integração;
* Regras de transição de status;
* Deploy gratuito;
* CI com GitHub Actions.

## Won’t Have — não fazer neste prazo

* Mapas;
* Geolocalização;
* Pagamentos;
* WebSocket;
* Microserviços;
* Kubernetes;
* Mensageria;
* Redis;
* Recuperação de senha;
* Perfis complexos;
* Design excessivamente elaborado.

---

# 12. Critérios de aceite do produto

O projeto estará pronto quando:

* O projeto puder ser clonado;
* As instruções do README funcionarem;
* O back-end iniciar sem configuração obscura;
* O front-end iniciar;
* O usuário conseguir cadastrar-se;
* O usuário conseguir fazer login;
* O token for utilizado nas chamadas;
* A API rejeitar acessos sem autenticação;
* Um pedido puder ser criado;
* Os pedidos puderem ser listados;
* Um pedido puder ser buscado por ID;
* O status puder ser atualizado;
* Os dados permanecerem salvos após reiniciar a aplicação;
* O repositório possuir commits progressivos;
* Não existirem senhas, tokens ou segredos reais versionados;
* O Teste de Personalidade estiver incluído na entrega final;
* O e-mail for enviado antes de 23:59 de 03/08/2026.

---

# 13. Definition of Done

Uma tarefa somente poderá ser considerada concluída quando:

1. O código estiver implementado;
2. O fluxo principal tiver sido testado;
3. Os erros básicos forem tratados;
4. Não houver dados sensíveis no código;
5. O código estiver formatado;
6. O commit correspondente tiver sido criado;
7. A aplicação continuar inicializando;
8. A documentação for atualizada quando necessário.

---

# 14. Estratégia de commits

O histórico deve demonstrar evolução real. Evitar um único commit com todo o projeto.

Sequência sugerida:

```text
chore: initialize backend and frontend projects

feat(auth): add user persistence and password encryption

feat(auth): implement user registration

feat(auth): implement JWT authentication

feat(orders): add order domain and persistence

feat(orders): implement create and list operations

feat(orders): add order details and status update

feat(api): add global exception handling

feat(web): implement authentication flow

feat(web): add orders listing page

feat(web): implement order creation form

feat(web): allow order status updates

test: add authentication and order service tests

docs(api): configure OpenAPI documentation

docs: complete project setup and usage instructions

fix: resolve final integration issues
```

Evitar commits como:

```text
ajustes
teste
mudanças
final
agora vai
corrigindo
```

---

# 15. Estrutura sugerida do back-end

```text
backend/
├── src/main/java/com/example/ordertracker/
│   ├── auth/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── service/
│   │   └── security/
│   ├── user/
│   │   ├── domain/
│   │   └── repository/
│   ├── order/
│   │   ├── controller/
│   │   ├── domain/
│   │   ├── dto/
│   │   ├── repository/
│   │   └── service/
│   ├── shared/
│   │   ├── config/
│   │   └── exception/
│   └── OrderTrackerApplication.java
├── src/main/resources/
│   └── application.yml
├── src/test/
└── pom.xml
```

Não é necessário implementar uma Clean Architecture completa. Para o prazo disponível, uma separação consistente entre controller, service, repository, DTO e domínio é mais apropriada.

---

# 16. Estrutura sugerida do front-end

```text
frontend/
├── src/
│   ├── api/
│   │   ├── client.ts
│   │   ├── authApi.ts
│   │   └── orderApi.ts
│   ├── components/
│   │   ├── OrderCard.tsx
│   │   ├── OrderForm.tsx
│   │   ├── StatusBadge.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── OrdersPage.tsx
│   │   └── NewOrderPage.tsx
│   ├── types/
│   │   ├── auth.ts
│   │   └── order.ts
│   ├── routes/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

---

# 17. Riscos e mitigação

| Risco                                        | Impacto | Mitigação                                           |
| -------------------------------------------- | ------: | --------------------------------------------------- |
| Problemas com JWT e Spring Security          |    Alto | Implementar e testar autenticação antes dos pedidos |
| Incompatibilidade do SQLite com JPA          |   Médio | Fazer teste de persistência logo no primeiro dia    |
| CORS bloqueando o React                      |   Médio | Configurar origem do Vite no Spring Security        |
| Relacionamento entre pedido e itens          |   Médio | Testar criação com múltiplos itens pelo Swagger     |
| Perder tempo com layout                      |    Alto | Usar interface simples e funcional                  |
| Adicionar escopo desnecessário               |    Alto | Seguir MoSCoW e concluir os itens P0 primeiro       |
| README incompleto                            |    Alto | Reservar tempo específico no último dia             |
| Projeto funcionar apenas na máquina original |    Alto | Fazer clone ou execução em pasta limpa              |
| Um único commit final                        |   Médio | Commitar ao concluir cada tarefa                    |
| Envio próximo de 23:59                       |    Alto | Meta interna de envio às 22:30                      |

---

# 18. Checklist de validação final

## Back-end

* [ ] Cadastro funcionando;
* [ ] E-mail duplicado tratado;
* [ ] Senha armazenada com hash;
* [ ] Login funcionando;
* [ ] JWT validado;
* [ ] Rotas protegidas;
* [ ] Pedido criado;
* [ ] Status inicial `RECEBIDO`;
* [ ] Pedidos listados;
* [ ] Pedido buscado por ID;
* [ ] Status atualizado;
* [ ] Pedido inexistente retorna `404`;
* [ ] Entrada inválida retorna `400`;
* [ ] Banco persiste os dados;
* [ ] Swagger acessível.

## Front-end

* [ ] Cadastro;
* [ ] Login;
* [ ] Logout;
* [ ] Redirecionamento de usuário não autenticado;
* [ ] Listagem de pedidos;
* [ ] Estado de carregamento;
* [ ] Estado de lista vazia;
* [ ] Formulário de novo pedido;
* [ ] Inclusão de múltiplos itens;
* [ ] Exibição do status;
* [ ] Atualização de status;
* [ ] Mensagens de erro;
* [ ] Layout minimamente responsivo.

## Repositório

* [ ] README completo;
* [ ] `.gitignore` configurado;
* [ ] Banco gerado não versionado, salvo decisão contrária documentada;
* [ ] Nenhum segredo versionado;
* [ ] Histórico de commits consistente;
* [ ] Repositório acessível;
* [ ] Comandos documentados;
* [ ] Versões de Java e Node informadas.

## Entrega

* [ ] Link do repositório;
* [ ] Acesso concedido, caso privado;
* [ ] Resultado do Teste de Personalidade;
* [ ] Desafio técnico;
* [ ] E-mail revisado;
* [ ] Envio realizado antes das 23:59 de 03/08/2026.

---

# 19. Ordem prática de execução

A sequência mais segura é:

```text
1. Repositório
2. SQLite
3. Entidade User
4. Cadastro
5. Login
6. JWT
7. Proteção das rotas
8. Entidades Order e OrderItem
9. Criar pedido
10. Listar pedidos
11. Buscar por ID
12. Atualizar status
13. Tratamento de erros
14. Swagger
15. React: autenticação
16. React: listagem
17. React: criação
18. React: atualização de status
19. Testes
20. README
21. Validação em ambiente limpo
22. Envio
```

Essa ordem reduz dependências quebradas e garante que o núcleo obrigatório esteja pronto antes das melhorias visuais.

---

# 20. Resultado esperado para avaliação

A entrega ideal deve permitir que o avaliador execute:

```bash
git clone <repositorio>
cd backend
./mvnw spring-boot:run
```

Depois:

```bash
cd frontend
npm install
npm run dev
```

E consiga completar o seguinte fluxo:

```text
Cadastrar usuário
→ Fazer login
→ Criar pedido
→ Visualizar pedido
→ Consultar detalhes
→ Atualizar status
→ Recarregar a aplicação
→ Confirmar que os dados permanecem salvos
```

O principal diferencial não será a quantidade de funcionalidades, mas a combinação de:

* Requisitos atendidos;
* Código legível;
* Boas decisões técnicas;
* Segurança básica;
* Tratamento de erros;
* Commits organizados;
* Documentação clara;
* Projeto simples de executar.
