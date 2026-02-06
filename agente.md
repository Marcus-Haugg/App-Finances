# 📐 Documento de Arquitetura – App de Gestão Financeira

Este documento descreve a **organização completa de pastas** e a **arquitetura MVC (Model–View–Controller)** aplicada tanto no **Frontend (React)** quanto no **Backend (API + MySQL)** para o aplicativo de gestão financeira pessoal.

---

## 🧠 Visão Geral da Arquitetura

O projeto é dividido em **dois repositórios principais**, mantendo separação total de responsabilidades:

```
finance-app/
├── frontend-react/
└── backend-api/
```

* **Frontend (React)** → Camada de apresentação (View)
* **Backend (Node.js / Express)** → Regras de negócio (Controller + Model)
* **Banco de Dados (MySQL)** → Persistência dos dados

Fluxo:

```
Usuário → React (View) → API (Controller) → Model → MySQL
```

---

## ⚛️ FRONTEND – React (MVC Adaptado)

No frontend, o MVC é adaptado ao padrão React, mantendo clara separação entre **UI**, **lógica** e **dados**.

### 📁 Estrutura de Pastas

```
frontend-react/
└── src/
    ├── models/
    │   ├── TransactionModel.js
    │   ├── CategoryModel.js
    │   └── ForecastModel.js
    │
    ├── controllers/
    │   ├── TransactionController.js
    │   ├── CategoryController.js
    │   └── ForecastController.js
    │
    ├── views/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Button.jsx
    │   │   │   ├── Input.jsx
    │   │   │   └── Card.jsx
    │   │   │
    │   │   ├── dashboard/
    │   │   │   ├── BalanceCard.jsx
    │   │   │   ├── SummaryCard.jsx
    │   │   │   └── ForecastCard.jsx
    │   │   │
    │   │   ├── transactions/
    │   │   │   ├── TransactionForm.jsx
    │   │   │   └── TransactionList.jsx
    │   │   │
    │   │   └── charts/
    │   │       └── CategoryChart.jsx
    │   │
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Transactions.jsx
    │   │   └── Summary.jsx
    │   │
    │   └── layout/
    │       ├── Header.jsx
    │       ├── Footer.jsx
    │       └── AppLayout.jsx
    │
    ├── services/
    │   └── api.js
    │
    ├── routes/
    │   └── AppRoutes.jsx
    │
    ├── styles/
    │   ├── global.css
    │   └── theme.js
    │
    ├── App.jsx
    └── main.jsx
```

### 🔍 Responsabilidades

* **models/**: Estrutura de dados e validações simples
* **controllers/**: Comunicação com API e orquestração de ações
* **views/**: Componentes visuais e páginas
* **services/**: Configuração de chamadas HTTP (fetch/axios)

---

## 🖥️ BACKEND – API Node.js + Express (MVC Clássico)

O backend segue o **MVC tradicional**, sendo o único responsável por acessar o **MySQL**.

### 📁 Estrutura de Pastas

```
backend-api/
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── models/
│   │   ├── TransactionModel.js
│   │   ├── CategoryModel.js
│   │   └── UserModel.js
│   │
│   ├── controllers/
│   │   ├── TransactionController.js
│   │   ├── CategoryController.js
│   │   └── ForecastController.js
│   │
│   ├── services/
│   │   └── ForecastService.js
│   │
│   ├── routes/
│   │   ├── transaction.routes.js
│   │   ├── category.routes.js
│   │   └── forecast.routes.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
└── package.json
```

---

## 🗄️ BANCO DE DADOS – MySQL

O banco de dados é acessado **exclusivamente pelos Models do Backend**.

### 📌 Exemplo de Tabela – Transactions

```sql
CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('income','expense') NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  category VARCHAR(100),
  date DATE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔮 Previsão de Saldo (Arquitetura)

* **Service (Backend)**: Calcula média diária e previsão
* **Controller (Backend)**: Exposição via endpoint `/forecast`
* **Controller (Frontend)**: Consome endpoint
* **View (Frontend)**: Exibe previsão

---

## ✅ Benefícios dessa Arquitetura

* Separação clara de responsabilidades
* Fácil manutenção e escalabilidade
* Preparado para autenticação e multiusuário
* Código limpo e profissional
* Ideal para MVP e produto real

---

## 🚀 Próximos Passos Recomendados

* Criar CRUD completo de transações
* Implementar autenticação (JWT)
* Criar versionamento da API
* Containerizar com Docker (API + MySQL)

---

📌 **Este documento serve como referência oficial da arquitetura do projeto.**

