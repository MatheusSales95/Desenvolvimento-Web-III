# 🌤️ WeatherApp — Site de Consulta do Clima

Aplicação web em **TypeScript + Express** que consulta o clima em tempo real de qualquer cidade do mundo, integrando-se à API pública do **OpenWeatherMap**.

> **Atividade 4 — Desenvolvimento Web III (Aula 9: TypeScript com MongoDB)**

---

## 📋 Funcionalidades

- ✅ Busca do clima por nome de cidade
- ✅ Exibição de cidade, país, temperatura, sensação térmica, umidade, condição do tempo e ícone
- ✅ Tratamento de erros (cidade não encontrada, conexão, API key inválida)
- ✅ Validação de entrada (impede buscas vazias)
- ✅ Interface responsiva (desktop e mobile)
- ✅ Descrições em português (parâmetro `lang=pt_br`)
- ✅ Temperatura em Celsius (parâmetro `units=metric`)

---

## 🗂️ Estrutura do Projeto

```
weatherapp/
├── src/
│   └── server.ts          # Servidor Express + integração com a API
├── views/
│   ├── index.html         # Página principal
│   ├── style.css          # Estilos
│   └── script.js          # Lógica do frontend (fetch para o backend)
├── .env                   # Variáveis de ambiente (API_KEY e PORT)
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Como Executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Conferir o arquivo `.env`

O arquivo `.env` já está criado com sua chave:

```
API_KEY=1b28786f187cd2cc3a5678a70933f05c
PORT=3000
```

### 3. Rodar em modo desenvolvimento

```bash
npm run dev
```

Ou rodar a versão compilada:

```bash
npm run build
npm start
```

### 4. Acessar no navegador

```
http://localhost:3000
```

---

## 🔧 Tecnologias Utilizadas

| Tecnologia | Função |
|------------|--------|
| TypeScript | Linguagem principal do backend |
| Node.js + Express | Servidor HTTP |
| Axios | Cliente HTTP para chamar a API externa |
| Dotenv | Gerenciamento de variáveis de ambiente |
| HTML / CSS / JavaScript | Frontend simples (pasta `views`) |
| OpenWeatherMap API | Fonte dos dados climáticos |

---

## 🌐 Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Serve a página `index.html` |
| GET | `/weather?city=NOME` | Retorna JSON com dados do clima da cidade |

### Exemplo de resposta de `/weather?city=Campinas`:

```json
{
  "cidade": "Campinas",
  "pais": "BR",
  "temperatura": 24,
  "sensacao": 25,
  "umidade": 70,
  "descricao": "céu limpo",
  "icone": "01d"
}
```

---

## 🛡️ Tratamento de Erros

| Situação | Status | Mensagem |
|----------|--------|----------|
| Campo vazio | 400 | "Por favor, informe o nome de uma cidade." |
| Cidade inexistente | 404 | "Cidade não encontrada. Verifique o nome e tente novamente." |
| API Key inválida | 401 | "Chave de API inválida. Verifique a configuração." |
| Falha geral | 500 | "Erro ao consultar a API do clima. Tente novamente mais tarde." |

---

## 📌 Observação de Segurança

A `API_KEY` **nunca** é exposta no frontend. Toda chamada ao OpenWeatherMap acontece no backend (rota `/weather`), e o cliente apenas conversa com o seu próprio servidor.
