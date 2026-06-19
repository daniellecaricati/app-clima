# ☀️ Aplicativo de Clima Simples

Um aplicativo web interativo e responsivo para consulta de temperatura em tempo real de qualquer cidade do mundo, consumindo dados da API pública e gratuita da Open-Meteo.

## 📸 Sobre o Projeto

Este projeto foi desenvolvido para praticar conceitos fundamentais de desenvolvimento Front-end, incluindo:

* Estruturação de páginas com HTML5
* Estilização moderna com CSS3
* Consumo de APIs REST utilizando JavaScript
* Programação assíncrona com Async/Await
* Manipulação do DOM
* Organização de código em módulos
* Testes básicos de integração

O usuário informa o nome de uma cidade e o sistema consulta automaticamente as coordenadas geográficas através da API de Geocodificação da Open-Meteo. Em seguida, busca a temperatura atual da localidade e exibe o resultado de forma amigável na interface.

---

## 🚀 Tecnologias Utilizadas

* **HTML5** — Estruturação semântica da aplicação.
* **CSS3** — Estilização moderna utilizando Glassmorphism e responsividade.
* **JavaScript (ES6+)** — Manipulação de DOM, módulos JavaScript, Fetch API e Async/Await.
* **Open-Meteo API** — Serviço de geocodificação e previsão meteorológica.

---

## 📦 Estrutura de Pastas

```text
meu-app-clima/
│
├── index.html          # Página principal da aplicação
├── css/
│   └── styles.css      # Estilização visual
├── js/
│   ├── app.js          # Inicialização e eventos da aplicação
│   └── api.js          # Consumo das APIs
├── testes/
│   └── api.test.js     # Testes integrados
└── README.md           # Documentação do projeto
```

---

## ⚙️ Funcionalidades

* Buscar temperatura atual de qualquer cidade.
* Consulta automática de latitude e longitude.
* Interface simples e intuitiva.
* Layout responsivo para desktop e dispositivos móveis.
* Tratamento básico de erros para cidades não encontradas.
* Testes integrados para validação das funções da API.

---

## 🔧 Como Instalar e Executar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/meu-app-clima.git
```

### 2. Acesse a pasta do projeto

```bash
cd meu-app-clima
```

### 3. Abra o projeto no Visual Studio Code

```bash
code .
```

### 4. Instale a extensão Live Server

Caso ainda não possua a extensão instalada, procure por **Live Server** na aba de extensões do VS Code e instale-a.

### 5. Execute o projeto

Clique com o botão direito sobre o arquivo `index.html` e selecione:

```text
Open with Live Server
```

O navegador abrirá automaticamente exibindo a aplicação.

---

## 🎮 Como Utilizar

1. Abra o aplicativo no navegador.
2. Digite o nome de uma cidade no campo de busca.
3. Clique no botão **Buscar**.
4. Aguarde a consulta à API.
5. Visualize a temperatura atual da cidade pesquisada.

### Exemplos de cidades

* São Paulo
* Rio de Janeiro
* Londres
* Nova York
* Tóquio
* Paris

---

## 🧪 Como Executar os Testes

Os testes foram desenvolvidos para serem executados diretamente pelo navegador.

### Passo 1

Abra o arquivo `index.html`.

Localize a tag:

```html
<script type="module" src="js/app.js"></script>
```

Substitua temporariamente por:

```html
<script type="module" src="testes/api.test.js"></script>
```

### Passo 2

Salve o arquivo.

O Live Server atualizará a página automaticamente.

### Passo 3

Abra o Console do Navegador:

* Pressione **F12**
* Ou clique com o botão direito → **Inspecionar**
* Acesse a aba **Console**

### Passo 4

Verifique os resultados dos testes.

Exemplo:

```text
✅ Teste 1 passou
✅ Teste 2 passou
❌ Teste 3 falhou
```

### Passo 5

Após concluir os testes, restaure a referência original:

```html
<script type="module" src="js/app.js"></script>
```

---

## 📚 Conceitos Praticados

* HTML Semântico
* CSS Responsivo
* Glassmorphism
* JavaScript Moderno (ES6+)
* Fetch API
* Async/Await
* Manipulação do DOM
* Modularização de Código
* Tratamento de Erros
* Integração com APIs REST
* Testes de Integração

---

## 🌎 API Utilizada

Open-Meteo

Documentação Oficial:

https://open-meteo.com/

---

## 👩‍💻 Autora

Desenvolvido por **Danielle Caricati** como projeto de estudo e prática de desenvolvimento Front-end e consumo de APIs.
