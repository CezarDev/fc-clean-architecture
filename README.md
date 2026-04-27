# Clean Architecture

Implementação de Clean Architecture em TypeScript com foco em boas práticas de domínio, incluindo Notification Pattern, Domain Events e Use Cases.

## Tecnologias

- **TypeScript 4.5**
- **Express** — API REST
- **Sequelize + SQLite** — persistência
- **Yup** — validação de esquemas
- **Jest + SWC** — testes unitários e de integração

## Arquitetura

```
src/
├── domain/                  # Regras de negócio
│   ├── @shared/             # Abstrações reutilizáveis
│   │   ├── entity/          # Classe base Entity
│   │   ├── event/           # Event Dispatcher
│   │   ├── notification/    # Notification Pattern
│   │   ├── repository/      # Interface de repositório
│   │   └── validator/       # Interface de validador
│   ├── customer/            # Contexto de clientes
│   ├── product/             # Contexto de produtos
│   └── checkout/            # Contexto de pedidos
├── usecase/                 # Casos de uso (Application Layer)
└── infrastructure/          # Repositórios, API, ORM
```

## Notification Pattern

As entidades do domínio utilizam o **Notification Pattern** para acumular erros de validação em vez de lançar exceções imediatamente. Isso permite que todas as inconsistências sejam identificadas e reportadas de uma única vez.

### Como funciona

1. A classe base `Entity` expõe uma instância de `Notification`.
2. Um `ValidatorInterface<T>` (implementado com Yup) adiciona erros à notificação via `entity.notification.addError()`.
3. A entidade só lança `NotificationError` ao final da validação, se `notification.hasErrors()` for verdadeiro.

```typescript
// Dois erros coletados em uma única chamada
new Product("123", "", -1);
// NotificationError: "product: Name is required,product: Price must be greater than zero"
```

### Entidades com Notification Pattern

| Entidade | Validador | Contexto de erro |
|----------|-----------|-----------------|
| `Customer` | `CustomerYupValidator` | `"customer"` |
| `Product` | `ProductYupValidator` | `"product"` |

## Instalação e uso

```bash
npm install
npm run dev     # Sobe o servidor Express
```

## Testes

```bash
npm test                                  # TypeScript check + todos os testes
node_modules/.bin/jest --no-coverage     # Apenas testes (sem check de tipos)
```

**Cobertura:** 56 testes em 19 suites (unitários, integração e e2e).

## Domain Events

O contexto de `Product` dispara eventos de domínio (ex: `ProductCreatedEvent`) via `EventDispatcher`, permitindo que handlers sejam registrados e executados de forma desacoplada.

## API REST

Rotas disponíveis em `src/infrastructure/api/`:

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/customer` | Criar cliente |
| `GET` | `/customer` | Listar clientes (JSON ou XML) |
| `GET` | `/customer/:id` | Buscar cliente |
| `PUT` | `/customer/:id` | Atualizar cliente |
