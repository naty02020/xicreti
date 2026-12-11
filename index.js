const letra = `
Cole a letra completa da música aqui.
Separe cada verso em uma linha.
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