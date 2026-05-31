let perguntaAtual = 0;
let ordem = [];
let respostas = [2, 1, 0, 2, 1, 2, 0, 2, 0, 3, 1, 2, 2, 3, 1, 2];
let acertou = [];
let pontuacao = 0;
let trava = false;

function sortearOrdem() {    
    while (ordem.length < 6) {
        let n = Math.floor(Math.random() * 16)
        let encontrou = false;

        for (let y = 0; y < ordem.length; y++) {
            if (ordem[y] == 'pergunta' + n) {
                encontrou = true;
            }
        }

        if (!encontrou) {
            ordem.push('pergunta' + n);
        }

        console.log(ordem)
    }

    return ordem;
}

function iniciar() {
    ordem = sortearOrdem();

    document.getElementById('numero').style.display = 'block';
    document.getElementById('numero').innerHTML = 'Pergunta 1/6';
    document.getElementById('iniciar').style.display = 'none';
    document.getElementById(ordem[perguntaAtual]).style.display = 'block';
}

function proxima() {
    perguntaAtual++;
    document.getElementById('numero').innerHTML = `Pergunta ${perguntaAtual + 1}/6`;
    document.getElementById('proxima').style.display = 'none';

    if (perguntaAtual == 6) {
        finalizar();
    } else if (perguntaAtual == 5) {
        document.getElementById('proxima').innerHTML = 'Ver resultado';
        document.getElementById(ordem[perguntaAtual]).style.display = 'block';
        document.getElementById(ordem[perguntaAtual - 1]).style.display = 'none';
    } else {
        document.getElementById(ordem[perguntaAtual]).style.display = 'block';
        document.getElementById(ordem[perguntaAtual - 1]).style.display = 'none';
    };

    trava = false;
}

function verificar(alt, qst) {
    if (!trava) {
        if (alt == respostas[qst]) {
            pontuacao++;
            acertou.push(qst);
        }

        for (let i = 0; i < 4; i++) {
            document.getElementById(`p${qst}r${i}`).style.background = '#9c9c9c';

            if (alt == respostas[qst]) {
                document.getElementById(`p${qst}r${alt}`).style.background = '#0da014';
            } else {
                document.getElementById(`p${qst}r${alt}`).style.background = '#b33737';
            }
        }
    }

    document.getElementById('proxima').style.display = 'block';
    trava = true;
}

function finalizar() {
    document.getElementById(ordem[perguntaAtual - 1]).style.display = 'none';
    document.getElementById('reiniciar').style.display = 'block';
    document.getElementById('resultado').style.display = 'block';
    document.getElementById('numero').style.display = 'none';

    if (pontuacao <= 2) {
        document.getElementById('resultado').innerHTML = `
            Você foi REPROVADO com apenas ${pontuacao} acerto(s)!
        `;
    } else if (pontuacao <= 4) {
        document.getElementById('resultado').innerHTML = `
            Você está de RECUPERAÇÃO com ${pontuacao} acertos!
        `;
    } else {
        document.getElementById('resultado').innerHTML = `
            PARABÉNS! Você foi APROVADO com ${pontuacao} acertos!
        `;
    }

    console.log(pontuacao)
}

function reiniciar() {
    perguntaAtual = 0;
    ordem = [];
    acertou = [];
    pontuacao = 0;
    trava = false;

    for (let y = 0; y < 16; y++) {
        for (let i = 0; i < 4; i++) {
            document.getElementById(`p${y}r${i}`).style.background = '#334155';
        }
    }

    document.getElementById('resultado').style.display = 'none';
    document.getElementById('iniciar').style.display = 'block';
    document.getElementById('reiniciar').style.display = 'none';
}