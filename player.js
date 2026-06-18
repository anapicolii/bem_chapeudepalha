const { sleep } = require('./utils');
const { Musica } = require('./musica');
const { Parte } = require('./parte');

const Bem = new Musica('Bem', 'Chapéu de Palha');

// Letra da música
const letra = [
    { texto: "Se tu me visse como eu vejo tu, meu bem", tempo: 5500},
    { texto: "Eu ficaria bem, tu ficaria bem", tempo: 9500 },
    { texto: "Se eu me espalhasse em ti como tu fez em mim", tempo: 5000 },
    { texto: "Não ia fazer mal, não ia fazer mal a ninguém", tempo: 10500 },

    { texto: "  Tudo em volta tem um pouco", tempo: 7500 },
    { texto: "  Do pouco que eu tenho de ti", tempo: 7500 },
    { texto: "  No meu quarto, teu cheiro, tu esqueceu aqui", tempo: 13000 },
    { texto: "  E na tua falta me resta solidão", tempo: 26500 },

    { texto: "Se os meus olhos te cantassem como cantam os teus", tempo: 5000 },
    { texto: "Eu ficaria bem, tu ficaria bem", tempo: 10000 },
    { texto: "Essa mania de querer o que eu não posso ter", tempo: 5000 },

    //
    { texto: "Talvez só uma vez eu deva esquecer", tempo: 10000 },

    { texto: "  Tudo em volta tem um pouco", tempo: 7500 },
    { texto: "  Do pouco que eu tenho de ti", tempo: 7500 },

    //
    { texto: "  No meu quarto, teu cheiro, tu esqueceu aqui", tempo: 12000 },
    { texto: "  E na tua falta me resta solidão", tempo: 26000 },
    

    { texto: "E essas fotos que carregam alguns sonhos meus", tempo: 5500 },
    { texto: "Pesam no meu coração vazio", tempo: 9000 },
    { texto: "Essa mania de lembrar do que nunca foi meu", tempo: 6000 },
    { texto: "Talvez só uma vez eu deva esquecer", tempo: 11000 },

    { texto: "  Tudo em volta tem um pouco", tempo: 7000 },
    { texto: "  Do pouco que eu tenho de ti", tempo: 10000 },
    { texto: "  No meu quarto, teu cheiro, tu esqueceu aqui", tempo: 17000 },
    { texto: "  E no silêncio eu escuto você", tempo: 25000 },
];

// Cria uma Parte para cada linha
letra.forEach((item, i) => {
    Bem.addParte(
        new Parte(
            item.texto,
            item.tempo,
            `linha${i + 1}`
        )
    );
});

async function play() {
    try {
        console.log(Bem.nome + " por " + Bem.artista);

        await sleep(17000);

        for (let i = 0; i < Bem.partes.length; i++) {
            console.log(Bem.partes[i].letra);
            await sleep(Bem.partes[i].tempoEspera);
        }

    } catch (error) {
        console.log(error);
    }
}

play();