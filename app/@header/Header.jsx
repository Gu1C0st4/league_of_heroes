import Link from "next/link";

export default function Header(props) {
    return (
        <header className="header">
            <div className="header-content">
                <h1>{props.project_name}</h1>
                <h3>desenvolvido por {props.my_name}</h3>

                <nav className="menu">
                    <Link href="/" className="menu-link">
                        Home
                    </Link>
                    <Link href="/dashboard" className="menu-link">
                        Dashboard
                    </Link>
                </nav>
            </div>
        </header>
    );
}
