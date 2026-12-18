export default function Footer(props) {
    return (
        <footer className="footer">
            <p>
                {props.project_name} - Copyright © 2026 by {props.my_name}.
            </p>
        </footer>
    );
}