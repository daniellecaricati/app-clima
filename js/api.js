// js/api.js

// 1. Transforma o nome da cidade em Latitude e Longitude
async function buscarCoordenadas(cidade) {
    const urlGeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
    
    try {
        const resposta = await fetch(urlGeocoding);
        const dados = await resposta.json();
        
        // Verifica se a cidade foi encontrada
        if (!dados.results || dados.results.length === 0) {
            throw new Error("Cidade não encontrada.");
        }
        
        // Retorna a latitude, longitude e o nome formatado da cidade
        const { latitude, longitude, name, country } = dados.results[0];
        return { latitude, longitude, nomeFormatado: `${name}, ${country}` };
    } catch (erro) {
        console.error("Erro na geocodificação:", erro);
        throw erro;
    }
}

// 2. Busca a temperatura atual usando as coordenadas
async function buscarTemperatura(latitude, longitude) {
    const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    
    try {
        const resposta = await fetch(urlClima);
        const dados = await resposta.json();
        
        if (!dados.current_weather) {
            throw new Error("Não foi possível obter os dados do clima.");
        }
        
        // Retorna a temperatura atual
        return dados.current_weather.temperature;
    } catch (erro) {
        console.error("Erro ao buscar clima:", erro);
        throw erro;
    }
}

// Exporta as funções para serem usadas em outros arquivos (se usar type="module" no HTML)
export { buscarCoordenadas, buscarTemperatura };