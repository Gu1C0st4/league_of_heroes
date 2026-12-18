"use client";

import { useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import { useHeroes } from "../context/HeroesContext";
import Loader from "../shared/Loader";

const heroiVazio = { id: 0, name: "", image: "", superpower: "" };

export default function HeroForm() {
    const { heroes, aCarregar } = useHeroes();
    const { id } = useParams();

    if (aCarregar) {
        return <Loader aSair={false} />;
    }

    const modoEdicao = id !== "new";
    const heroiExistente = modoEdicao ? heroes.find((h) => h.id === Number(id)) : null;

    if (modoEdicao && !heroiExistente) {
        notFound();
    }

    return <Formulario key={id} modoEdicao={modoEdicao} heroiInicial={heroiExistente} />;
}

function Formulario({ modoEdicao, heroiInicial }) {
    const { guardarHeroi, eMeu } = useHeroes();
    const router = useRouter();
    const [heroi, setHeroi] = useState(() =>
        heroiInicial ? { ...heroiVazio, ...heroiInicial } : heroiVazio
    );

    function handleChange(event) {
        const { name, value } = event.target;
        setHeroi((atual) => ({ ...atual, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (!eMeu) return;
        guardarHeroi(heroi);
        router.push("/dashboard");
    }

    function voltar() {
        router.push("/dashboard");
    }

    return (
        <main className="content">
            <h2 className="content-title">
                {modoEdicao ? "Editar Super-Herói" : "Adicionar Super-Herói"}
            </h2>

            {eMeu ? null : (
                <p className="mensagem-aviso">
                    Estás a ver a lista de outro utilizador: não podes gravar alterações.
                </p>
            )}

            <form className="formulario" onSubmit={handleSubmit}>
                <label className="campo">
                    <span>Nome</span>
                    <input
                        type="text"
                        name="name"
                        value={heroi.name}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label className="campo">
                    <span>Imagem (URL)</span>
                    <input
                        type="text"
                        name="image"
                        value={heroi.image}
                        onChange={handleChange}
                        placeholder="https://…"
                        pattern="https://.+"
                        title="O URL tem de começar por https://"
                        required
                    />
                </label>

                <label className="campo">
                    <span>Superpoder</span>
                    <input
                        type="text"
                        name="superpower"
                        value={heroi.superpower}
                        onChange={handleChange}
                    />
                </label>

                <div className="formulario-botoes">
                    <button type="button" className="botao-accao botao-voltar" onClick={voltar}>
                        Voltar
                    </button>
                    <button type="submit" className="botao-accao botao-gravar" disabled={!eMeu}>
                        Gravar
                    </button>
                </div>
            </form>
        </main>
    );
}
