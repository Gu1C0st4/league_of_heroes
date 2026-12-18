"use server";

// Corre só no servidor para o ID privado nunca chegar ao browser.
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const PRIVATE_ID = process.env.PRIVATE_ID;

async function gravar(caminho, dados) {
    if (!BASE_URL || !PRIVATE_ID) {
        throw new Error("Falta NEXT_PUBLIC_API_URL ou PRIVATE_ID em .env.local");
    }

    const resposta = await fetch(`${BASE_URL}${caminho}`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
        throw new Error(`Pedido POST falhou (${resposta.status})`);
    }
}

export async function saveHeroes(heroes) {
    await gravar(`/users/${PRIVATE_ID}`, heroes);
}

export async function saveTop(top) {
    await gravar(`/users/${PRIVATE_ID}/top`, top);
}
