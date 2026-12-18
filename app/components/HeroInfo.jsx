import Image from "next/image";

// Imagens de colegas podem vir por http ou de sites que não aceitam otimização
export function semOtimizacao(url) {
    return !url.startsWith("https://") || url.includes("wikia.nocookie.net");
}

// O next/image só aceita URLs absolutos
export function imagemValida(url) {
    return typeof url === "string" && /^https?:\/\/\S+$/.test(url);
}

export default function HeroInfo({ imagem, nome, prioridade = false }) {
    return (
        <div className="caixa">
            <div className="caixa-imagem">
                {imagemValida(imagem) ? (
                    <Image
                        src={imagem}
                        alt={nome}
                        fill
                        sizes="(max-width: 900px) 100vw, 33vw"
                        style={{ objectFit: "cover" }}
                        loading={prioridade ? "eager" : "lazy"}
                        unoptimized={semOtimizacao(imagem)}
                    />
                ) : null}
            </div>
            <p>{nome}</p>
        </div>
    );
}
