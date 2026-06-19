// testes/api.test.js
import { buscarCoordenadas, buscarTemperatura } from '../js/api.js';

async function rodarTestes() {
    console.log("🧪 Iniciando testes unitários...");

    // Teste 1: Buscar uma cidade válida
    try {
        const dados = await buscarCoordenadas("Londres");
        if (dados && dados.latitude && dados.longitude) {
            console.log("✅ Teste 1 Passou: Coordenadas de Londres encontradas.");
        } else {
            console.error("❌ Teste 1 Falhou: Objeto retornado está incompleto.");
        }
    } catch (erro) {
        console.error("❌ Teste 1 Falhou com erro:", erro.message);
    }

    // Teste 2: Buscar cidade inexistente (deve estourar um erro)
    try {
        await buscarCoordenadas("CidadeQueNaoExiste12345");
        console.error("❌ Teste 2 Falhou: A API deveria ter retornado um erro para cidade inexistente.");
    } catch (erro) {
        console.log("✅ Teste 2 Passou: Erro tratado corretamente para cidade inexistente.");
    }

    // Teste 3: Buscar temperatura com coordenadas válidas
    try {
        const temp = await buscarTemperatura(-23.5489, -46.6388); // São Paulo
        if (typeof temp === 'number') {
            console.log(`✅ Teste 3 Passou: Temperatura recebida com sucesso (${temp}°C).`);
        } else {
            console.error("❌ Teste 3 Falhou: Temperatura não é um número.");
        }
    } catch (erro) {
        console.error("❌ Teste 3 Falhou com erro:", erro.message);
    }
}

// Executa os testes automaticamente ao carregar o arquivo
rodarTestes();