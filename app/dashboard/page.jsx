"use client";

import Image from "next/image";
import Link from "next/link";
import { useHeroes } from "../context/HeroesContext";
import { imagemValida, semOtimizacao } from "../components/HeroInfo";
import Loader from "../shared/Loader";

export default function Dashboard() {
    const { heroes, top, topCheio, aCarregar, erro, eMeu, apagarHeroi, alternarFavorito } =
        useHeroes();

    return (
        <main className="content">
            <Loader aSair={!aCarregar} />

            <h2 className="content-title">Dashboard</h2>

            {erro ? <p className="mensagem-erro" role="alert">{erro}</p> : null}

            {eMeu ? null : (
                <p className="mensagem-aviso">
                    Estás a ver a lista de outro utilizador: só podes consultar.
                </p>
            )}

            <div className="dashboard-topo">
                {eMeu ? (
                    <Link href="/dashboard/heroes/new" className="botao-adicionar">
                        Adicionar Super-Herói
                    </Link>
                ) : (
                    <span className="botao-adicionar" aria-disabled="true">
                        Adicionar Super-Herói
                    </span>
                )}
            </div>

            <div className="tabela-container">
                <table className="tabela-herois">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Imagem</th>
                            <th>Nome</th>
                            <th>Superpoder</th>
                            <th>Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {heroes.map((heroi) => {
                            const eFavorito = top.some((h) => h.id === heroi.id);

                            return (
                                <tr key={heroi.id}>
                                    <td>{heroi.id}</td>
                                    <td>
                                        <div className="tabela-imagem">
                                            {imagemValida(heroi.image) ? (
                                                <Image
                                                    src={heroi.image}
                                                    alt={heroi.name}
                                                    fill
                                                    sizes="64px"
                                                    style={{ objectFit: "cover" }}
                                                    unoptimized={semOtimizacao(heroi.image)}
                                                />
                                            ) : null}
                                        </div>
                                    </td>
                                    <td>{heroi.name}</td>
                                    <td>{heroi.superpower ? heroi.superpower : "N/D"}</td>
                                    <td>
                                        <div className="accoes">
                                            <button
                                                className="botao-accao botao-apagar"
                                                onClick={() => apagarHeroi(heroi.id)}
                                                disabled={!eMeu}
                                            >
                                                Eliminar
                                            </button>
                                            <button
                                                className="botao-accao botao-favorito"
                                                onClick={() => alternarFavorito(heroi.id)}
                                                disabled={!eMeu || (!eFavorito && topCheio)}
                                                title={
                                                    !eFavorito && topCheio
                                                        ? "O Top-3 já está cheio"
                                                        : undefined
                                                }
                                            >
                                                {eFavorito ? "Remover Favorito" : "Adicionar Favorito"}
                                            </button>
                                            {eMeu ? (
                                                <Link
                                                    href={`/dashboard/heroes/${heroi.id}`}
                                                    className="botao-accao botao-editar"
                                                >
                                                    Editar
                                                </Link>
                                            ) : (
                                                <button className="botao-accao botao-editar" disabled>
                                                    Editar
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {!aCarregar && heroes.length === 0 ? (
                <p className="mensagem-vazia">Ainda não há super-heróis nesta lista.</p>
            ) : null}
        </main>
    );
}
