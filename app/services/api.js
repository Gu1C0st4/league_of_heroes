export const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export const PUBLIC_ID = process.env.NEXT_PUBLIC_PUBLIC_ID;

export { saveHeroes, saveTop } from "./gravar";

const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
};

async function pedido(caminho, opcoes = {}) {
    if (!BASE_URL) throw new Error("Falta NEXT_PUBLIC_API_URL em .env.local");

    const resposta = await fetch(`${BASE_URL}${caminho}`, { headers, ...opcoes });

    if (!resposta.ok) {
        throw new Error(`Pedido ${opcoes.method ?? "GET"} ${caminho} falhou (${resposta.status})`);
    }

    const texto = await resposta.text();
    if (!texto) return null;

    // O servidor pode devolver o array guardado como texto: nesse caso faz-se parse outra vez
    const dados = JSON.parse(texto);
    return typeof dados === "string" ? JSON.parse(dados) : dados;
}

export const getUsers = (signal) => pedido("/users/", { signal });

export const getHeroes = (publicId = PUBLIC_ID, signal) =>
    pedido(`/users/${publicId}`, { signal });

export const getTop = (publicId = PUBLIC_ID, signal) =>
    pedido(`/users/${publicId}/top`, { signal });
