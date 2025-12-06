// Configurações da API
export const API_CONFIG = {

  BASE_URL: 'http://localhost:5000/api',

  TIMEOUT: 10000,

  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

export const CATEGORIES = [
  { label: 'Eletrônicos', value: 'Eletrônicos' },
  { label: 'Roupas', value: 'Roupas' },
  { label: 'Livros', value: 'Livros' },
  { label: 'Outros', value: 'Outros' },
];


export const CATEGORY_COLORS = {
  'Eletrônicos': '#3498db',
  'Roupas': '#e74c3c', 
  'Livros': '#2ecc71',
  'Outros': '#f39c12',
};

export const STOCK_STATUS = {
  IN_STOCK: {
    text: 'Em estoque',
    color: '#27ae60', 
    backgroundColor: '#d5f4e6',
  },
  OUT_OF_STOCK: {
    text: 'Sem estoque',
    color: '#e74c3c',
    backgroundColor: '#fadbd8',
  },
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erro de conexão. Verifique sua internet.',
  SERVER_ERROR: 'Erro no servidor. Tente novamente mais tarde.',
  NOT_FOUND: 'Item não encontrado.',
  VALIDATION_ERROR: 'Preencha todos os campos obrigatórios corretamente.',
};

export const SUCCESS_MESSAGES = {
  CREATED: 'Item criado com sucesso!',
  UPDATED: 'Item atualizado com sucesso!',
  DELETED: 'Item excluído com sucesso!',
};

export const APP_CONFIG = {
  APP_NAME: 'CRUD Mobile',
  VERSION: '1.0.0',
  COMPANY: 'Sua Empresa',
};

export const VALIDATIONS = {
  MIN_PRICE: 0,
  MAX_PRICE: 1000000,
  MAX_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
};

export const FORMAT = {
  DATE: 'DD/MM/YYYY',
  TIME: 'HH:mm',
  DATETIME: 'DD/MM/YYYY HH:mm',
  CURRENCY: 'BRL',
};