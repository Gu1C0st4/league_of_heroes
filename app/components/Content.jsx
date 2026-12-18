"use client";

import HeroInfo from "./HeroInfo";
import Loader from "../shared/Loader";
import { useHeroes } from "../context/HeroesContext";

export default function Content() {
    const {
        top,
        aCarregar,
        erro,
        utilizadores,
        utilizadorSelecionado,
        setUtilizadorSelecionado,
    } = useHeroes();

    const loading = aCarregar || utilizadores === null;

    function mudarUtilizador(event) {
        setUtilizadorSelecionado(event.target.value);
    }

    return (
        <main className="content">
            <Loader aSair={!loading} />

            {utilizadores !== null ? (
                <label className="campo seletor-utilizador">
                    <span>Utilizador Selecionado</span>
                    <select value={utilizadorSelecionado} onChange={mudarUtilizador}>
                        {utilizadores.some((u) => u.id === utilizadorSelecionado) ? null : (
                            <option value={utilizadorSelecionado}>{utilizadorSelecionado}</option>
                        )}
                        {utilizadores.map((u) => (
                            <option key={u.id} value={u.id}>
                                {u.nome}
                            </option>
                        ))}
                    </select>
                </label>
            ) : null}

            {erro ? <p className="mensagem-erro" role="alert">{erro}</p> : null}

            <h2 className="content-title">Top-3 Heróis</h2>

            <div className="caixas">
                {top.map((heroi, index) => (
                    <HeroInfo
                        key={heroi.id}
                        imagem={heroi.image}
                        nome={heroi.name}
                        prioridade={index === 0}
                    />
                ))}
            </div>

            {!loading && top.length === 0 ? (
                <p className="mensagem-vazia">Este utilizador ainda não tem favoritos.</p>
            ) : null}
        </main>
    );
}
