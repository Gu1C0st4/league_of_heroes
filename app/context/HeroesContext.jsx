"use client";

import { createContext, use, useEffect, useState } from "react";
import {
    PUBLIC_ID,
    getUsers,
    getHeroes,
    getTop,
    saveHeroes,
    saveTop,
} from "../services/api";

const HeroesContext = createContext(null);
const MAX_TOP = 3;

// Aceita heróis com os nomes do enunciado (name/image) ou em português (nome/imagem)
function normalizarHeroi(h) {
    return {
        id: Number(h.id),
        name: h.name ?? h.nome ?? "",
        image: h.image ?? h.imagem ?? "",
        superpower: h.superpower ?? h.superpoder ?? "",
    };
}

function normalizarLista(dados) {
    return Array.isArray(dados) ? dados.filter(Boolean).map(normalizarHeroi) : [];
}

// A API guarda o top só com ids; também aceita heróis completos ao ler
function normalizarTop(dados, heroes) {
    if (!Array.isArray(dados)) return [];
    return dados
        .map((item) =>
            typeof item === "object" && item !== null
                ? normalizarHeroi(item)
                : heroes.find((h) => h.id === Number(item))
        )
        .filter(Boolean)
        .slice(0, MAX_TOP);
}

function normalizarUtilizador(u) {
    if (typeof u !== "object" || u === null) return { id: String(u), nome: String(u) };
    const id = String(u.public_id ?? u.publicId ?? u.id);
    return { id, nome: u.name ?? u.nome ?? u.username ?? u.numero ?? id };
}

export function HeroesProvider({ children }) {
    const [utilizadores, setUtilizadores] = useState(null);
    const [utilizadorSelecionado, setUtilizadorSelecionado] = useState(PUBLIC_ID);
    const [dados, setDados] = useState({ dono: null, heroes: [], top: [] });
    const [erro, setErro] = useState(null);

    const eMeu = utilizadorSelecionado === PUBLIC_ID;
    const aCarregar = dados.dono !== utilizadorSelecionado;

    useEffect(() => {
        const controlo = new AbortController();
        getUsers(controlo.signal)
            .then((lista) =>
                setUtilizadores(Array.isArray(lista) ? lista.map(normalizarUtilizador) : [])
            )
            .catch((e) => {
                if (e.name === "AbortError") return;
                setUtilizadores([]);
                setErro(e.message);
            });
        return () => controlo.abort();
    }, []);

    useEffect(() => {
        const controlo = new AbortController();
        Promise.all([
            getHeroes(utilizadorSelecionado, controlo.signal),
            getTop(utilizadorSelecionado, controlo.signal),
        ])
            .then(([listaHerois, listaTop]) => {
                const heroes = normalizarLista(listaHerois);
                setDados({
                    dono: utilizadorSelecionado,
                    heroes,
                    top: normalizarTop(listaTop, heroes),
                });
                setErro(null);
            })
            .catch((e) => {
                if (e.name === "AbortError") return;
                setDados({ dono: utilizadorSelecionado, heroes: [], top: [] });
                setErro(e.message);
            });
        return () => controlo.abort();
    }, [utilizadorSelecionado]);

    // Atualiza o ecrã logo (optimistic) e grava no servidor; se falhar, repõe o que estava
    async function gravar(novosHeroes, novoTop) {
        if (!eMeu) return;
        const anterior = dados;
        setDados({ dono: PUBLIC_ID, heroes: novosHeroes, top: novoTop });

        try {
            const pedidos = [];
            if (novosHeroes !== anterior.heroes) pedidos.push(saveHeroes(novosHeroes));
            if (novoTop !== anterior.top) pedidos.push(saveTop(novoTop.map((h) => h.id)));
            await Promise.all(pedidos);
            setErro(null);
        } catch (e) {
            setDados(anterior);
            setErro(e.message);
        }
    }

    function apagarHeroi(id) {
        const top = dados.top.some((h) => h.id === id)
            ? dados.top.filter((h) => h.id !== id)
            : dados.top;
        gravar(dados.heroes.filter((h) => h.id !== id), top);
    }

    // Submissão do formulário: id 0 = novo herói, outro id = edição
    function guardarHeroi(heroi) {
        if (heroi.id !== 0) {
            const heroes = dados.heroes.map((h) => (h.id === heroi.id ? { ...h, ...heroi } : h));
            const top = dados.top.some((h) => h.id === heroi.id)
                ? dados.top.map((h) => (h.id === heroi.id ? { ...h, ...heroi } : h))
                : dados.top;
            gravar(heroes, top);
            return;
        }

        const novoId = Math.max(0, ...dados.heroes.map((h) => h.id)) + 1;
        gravar([...dados.heroes, { ...heroi, id: novoId }], dados.top);
    }

    function alternarFavorito(id) {
        if (dados.top.some((h) => h.id === id)) {
            gravar(dados.heroes, dados.top.filter((h) => h.id !== id));
            return;
        }
        const heroi = dados.heroes.find((h) => h.id === id);
        if (!heroi || dados.top.length >= MAX_TOP) return;
        gravar(dados.heroes, [...dados.top, heroi]);
    }

    return (
        <HeroesContext
            value={{
                heroes: aCarregar ? [] : dados.heroes,
                top: aCarregar ? [] : dados.top,
                topCheio: dados.top.length >= MAX_TOP,
                aCarregar,
                erro,
                utilizadores,
                utilizadorSelecionado,
                setUtilizadorSelecionado,
                eMeu,
                apagarHeroi,
                guardarHeroi,
                alternarFavorito,
            }}
        >
            {children}
        </HeroesContext>
    );
}

export function useHeroes() {
    const contexto = use(HeroesContext);
    if (!contexto) {
        throw new Error("useHeroes tem de ser usado dentro de <HeroesProvider>");
    }
    return contexto;
}
