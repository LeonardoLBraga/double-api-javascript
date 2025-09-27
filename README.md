# 📌 Double API Javascript

API REST simples construída com **Node.js + Express + pnpm**, com suporte a testes usando **Vitest + Supertest**.

## 🚀 Funcionalidade
A API possui um endpoint que recebe um número e retorna o dobro desse número.
Se o valor enviado não for numérico, a API retorna um erro `400`.

### Exemplo
**Requisição:**
```
GET /dobrar/5
```

**Resposta:**
```json
{
  "numero": 5,
  "resultado": 10
}
```

**Requisição inválida:**
```
GET /dobrar/abc
```

**Resposta:**
```json
{
  "error": "O valor informado não é um número válido."
}
```

---

## 📂 Estrutura de Pastas
```
double-api-javascript/
 ├─ index.js               # Ponto de entrada da aplicação
 ├─ routes/                # Rotas da API
 │   └─ dobrar.js
 ├─ controllers/           # Lógica das rotas
 │   └─ dobrarController.js
 ├─ middlewares/           # Middlewares de tratamento
 │   └─ errorHandler.js
 ├─ tests/                 # Testes automatizados
 │   └─ dobrar.test.js
 ├─ .env                   # Variáveis de ambiente
 ├─ .gitignore             # Arquivos ignorados pelo Git
 └─ README.md              # Documentação do projeto
```

---

## 🛠️ Instalação e Uso

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/double-api-javascript.git
cd double-api-javascript
```

### 2. Instalar dependências
```bash
pnpm install
```

### 3. Rodar em modo desenvolvimento
```bash
pnpm dev
```
Servidor rodará em:
👉 `http://localhost:3000`

### 4. Rodar em produção
```bash
pnpm start
```

---

## 🧪 Testes
Rodar testes automatizados:
```bash
pnpm test
```

---

## ⚙️ Variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```
PORT=3000
NODE_ENV=development
```

---

## 📄 Licença
Este projeto está sob a licença **MIT**.
Sinta-se livre para usar, modificar e compartilhar!