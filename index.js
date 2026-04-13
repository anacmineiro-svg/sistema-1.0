const fs = require('fs');
const path = require('path');
const pasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(pasta, 'atendimentos.txt');


if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta);
}
function adicionarAtendimento(cliente, servico) {
    const registro = `Cliente: ${cliente} | Serviço: ${servico}\n`;
    fs.appendFileSync(caminhoArquivo, registro);
    console.log(`Atendimento de ${cliente} salvo!`);
}
function mostrarHistorico() {
    console.log('\n Histórico de atendimentos:\n');

    if (fs.existsSync(caminhoArquivo)) {
        const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
        console.log(conteudo);
    } else {
        console.log('Nenhum atendimento registrado ainda.');
    }
}

adicionarAtendimento('Joelma', 'Cantora');
adicionarAtendimento('Marcelo', 'Professor');
adicionarAtendimento('Ana', 'Contadora');

mostrarHistorico();