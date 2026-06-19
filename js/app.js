// js/app.js
import { buscarCoordenadas, buscarTemperatura } from './api.js';

async function obterClimaDaCidade(nomeDaCidade) {
    const painelResultado = document.getElementById("resultadoClima");
    painelResultado.innerHTML = "Buscando...";
    
    try {
        const coordenadas = await buscarCoordenadas(nomeDaCidade);
        const temperatura = await buscarTemperatura(coordenadas.latitude, coordenadas.longitude);
        
        // Altera o conteúdo da página com o resultado
        painelResultado.innerHTML = `
            <h3>${coordenadas.nomeFormatado}</h3>
            <p>Temperatura atual: <strong>${temperatura}°C</strong></p>
        `;
        
    } catch (erro) {
        painelResultado.innerHTML = `<span style="color: red;">Erro: ${erro.message}</span>`;
    }
}

// Conecta a função ao clique do botão da tela
document.getElementById("btnBuscar").addEventListener("click", () => {
    const nomeCidade = document.getElementById("campoCidade").value;
    if (nomeCidade.trim() !== "") {
        obterClimaDaCidade(nomeCidade);
    }
});