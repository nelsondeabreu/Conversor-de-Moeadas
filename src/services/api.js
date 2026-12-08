const BASE_URL = 'https://v6.exchangerate-api.com/v6/9a381329e945f29c70f2acbe/latest';

export const exchangeRateApi = async (fromCurrency) => {
  if (!fromCurrency || typeof fromCurrency !== 'string') {
    console.error('Moeda base inválida ou não informada');
    return null;
  }

  try {
    const url = `${BASE_URL}/${fromCurrency.toUpperCase()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();

    if (data.result !== 'success') {
      throw new Error(`API retornou erro: ${data['error-type'] || 'desconhecido'}`);
    }
    return data.conversion_rates;
  } catch (error) {
    console.error('Erro ao buscar taxa de câmbio:', error);
    return null;
  }
};