# ☀️ Aplicativo de Clima Simples

Um aplicativo web interativo e responsivo para consulta de temperatura em tempo real de qualquer cidade do mundo, consumindo os dados da API pública e gratuita da **Open-Meteo**.

## 🚀 Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página.
* **CSS3:** Estilização moderna utilizando conceito de *Glassmorphism* e responsividade.
* **JavaScript (ES6+):** Lógica assíncrona com `Async/Await`, consumo de API (`Fetch`) e manipulação de DOM através de módulos nativos.
* **Open-Meteo API:** Geocodificação e Previsão de Clima.

## 📦 Estrutura de Pastas

```text
meu-app-clima/
│
├── index.html          # Página principal da aplicação
├── css/
│   └── styles.css      # Estilização visual (CSS)
├── js/
│   ├── app.js          # Inicialização e controle de eventos do DOM
│   └── api.js          # Consumo das APIs (Geocodificação e Clima)
├── testes/
│   └── api.test.js     # Testes integrados executáveis no console
└── README.md           # Documentação do projeto