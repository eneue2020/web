import { useState } from "react";
import { DATA } from "../data.js";
import { BarraUrgencias } from "./Urgencias.jsx";

// Menú horizontal superior
export default function Header({ pagina }) {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);
  return (
    <header className="header">
      <BarraUrgencias />
      <div className="contenedor header-principal">
        <a href="#home" className="logo" aria-label="OSMISS - Inicio">
          <img src="logos/osmiss-logo.png" alt="OSMISS" />
        </a>
        <button className="btn-menu" aria-label="Abrir menú" onClick={() => setAbierto(!abierto)}>☰</button>
        <nav className={"nav" + (abierto ? " abierto" : "")}>
          <ul>
            {DATA.menu.map((item) =>
              item.destacado ? (
                <li key={item.id} className="nav-cta">
                  <a href={"#" + item.id} className="btn btn-destacado" onClick={cerrar}>{item.label}</a>
                </li>
              ) : (
                <li key={item.id} className={item.soloMovil ? "solo-movil" : undefined}>
                  <a
                    href={"#" + item.id}
                    className={(pagina === item.id ? "activo" : "") + (item.urgente ? " nav-urgente" : "")}
                    onClick={cerrar}
                  >
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
