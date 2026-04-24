import express, { Request, Response } from 'express';
import axios, { AxiosError } from 'axios';
import dotenv from 'dotenv';
import path from 'path';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

const app = express();
const PORT: number = Number(process.env.PORT) || 3000;
const API_KEY: string = process.env.API_KEY || '';

// Verifica se a API_KEY foi configurada
if (!API_KEY) {
  console.error('❌ ERRO: API_KEY não definida no arquivo .env');
  process.exit(1);
}

// Middleware: serve arquivos estáticos da pasta "views" (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '..', 'views')));

// ---------- TIPAGEM DOS DADOS DA API OPENWEATHERMAP ----------
interface OpenWeatherResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    main: string;
  }>;
}

interface WeatherResult {
  cidade: string;
  pais: string;
  temperatura: number;
  sensacao: number;
  umidade: number;
  descricao: string;
  icone: string;
}

// ---------- ROTAS ----------

// Rota raiz: serve a página principal
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

// Rota da API: consulta o clima de uma cidade
app.get('/weather', async (req: Request, res: Response) => {
  const city = (req.query.city as string)?.trim();

  // Validação: evita buscas vazias
  if (!city) {
    return res.status(400).json({
      error: 'Por favor, informe o nome de uma cidade.',
    });
  }

  try {
    const url = 'https://api.openweathermap.org/data/2.5/weather';

    const response = await axios.get<OpenWeatherResponse>(url, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',  // Temperatura em Celsius
        lang: 'pt_br',    // Descrição em português
      },
    });

    const data = response.data;

    const resultado: WeatherResult = {
      cidade: data.name,
      pais: data.sys.country,
      temperatura: Math.round(data.main.temp),
      sensacao: Math.round(data.main.feels_like),
      umidade: data.main.humidity,
      descricao: data.weather[0].description,
      icone: data.weather[0].icon,
    };

    return res.json(resultado);
  } catch (error) {
    const axiosError = error as AxiosError;

    // Cidade não encontrada
    if (axiosError.response?.status === 404) {
      return res.status(404).json({
        error: 'Cidade não encontrada. Verifique o nome e tente novamente.',
      });
    }

    // Chave de API inválida
    if (axiosError.response?.status === 401) {
      return res.status(401).json({
        error: 'Chave de API inválida. Verifique a configuração.',
      });
    }

    // Erro genérico
    console.error('Erro ao consultar OpenWeatherMap:', axiosError.message);
    return res.status(500).json({
      error: 'Erro ao consultar a API do clima. Tente novamente mais tarde.',
    });
  }
});

// ---------- INICIALIZAÇÃO DO SERVIDOR ----------
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
