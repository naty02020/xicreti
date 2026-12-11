const letra = `
A gente se conheceu há pouco tempo
Mas a gente já está falando em casamento
Tô correndo um risco sério de viver pra sempre
Com você
Entre um em um milhão, nasce um Adão e Eva
Um Romeu e Julieta em meio a tantas guerras
Mas quando se vale a pena, o amor supera
Não sou anjo da guarda, mas eu vou te proteger
Esse seu sorriso é o combustível pra eu viver
Iê-iê-iê-iê
Se você me pedir pra ficar pra sempre com você
Nem vou pensar duas vezes pra te responder
Cê sabe que eu vou, vou, vou
Pego minhas coisas e vou
Ficar pra sempre, sempre com você
Se você me pedir pra ficar pra sempre com você
Nem vou te responder, você sabe porque
Eu simplesmente vou, vou, vou
Eu largo tudo e vou
Ficar pra sempre, sempre com você
Oh-oh-oh-oh-oh
Oh-oh-oh-oh-oh
Oh-oh-oh-oh-oh
A gente se conheceu há pouco tempo
Mas a gente já está falando em casamento
Tô correndo um risco sério de viver pra sempre
Com você
Entre um em um milhão, nasce um Adão e Eva
Um Romeu e Julieta em meio a tantas guerras
Mas quando se vale a pena, o amor supera
Não sou anjo da guarda, mas eu vou te proteger
Esse seu sorriso é o combustível pra eu viver
Iê-iê
Se você me pedir pra ficar pra sempre com você
Nem vou pensar duas vezes pra responder
Cê sabe que eu vou, vou, vou
Pego minhas coisas e vou
Ficar pra sempre, sempre com você
Se você me pedir pra ficar pra sempre com você
Nem vou te responder, você sabe porque
Eu simplesmente vou, vou, vou
Eu largo tudo e vou
Ficar pra sempre, sempre com você
Oh-oh-oh-oh-oh
Oh-oh-oh-oh-oh
Oh-oh-oh-oh-oh.
`;

const cores = [
    "\x1b[95m",
    "\x1b[35m",
    "\x1b[96m",
    "\x1b[94m",
    "\x1b[97m"
];

const esperar = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

async function cantar() {
    console.clear();

    console.log("\x1b[95m");
    console.log("♡ Pra Sempre com Você ♡");
    console.log("\x1b[0m");

    await esperar(1500);

    const versos = letra.trim().split("\n");

    for (let i = 0; i < versos.length; i++) {
        const cor = cores[i % cores.length];

        process.stdout.write(cor);

        for (const caractere of versos[i]) {
            process.stdout.write(caractere);
            await esperar(85);
        }

        console.log("\x1b[0m");
        await esperar(1000);
    }

    console.log("\n\x1b[95m♡ ♡ ♡\x1b[0m");
}

cantar();