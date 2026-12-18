export default function Loader({ aSair }) {
    return (
        <div className={aSair ? "loader loader-saida" : "loader"} aria-hidden={aSair}>
            {/* GIF animado: <img> simples evita a otimização do next/image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="https://cdn.dribbble.com/userupload/22076800/file/original-8e7ce77dec0edaf0105e8287038f6e60.gif"
                alt="A carregar..."
            />
        </div>
    );
}
