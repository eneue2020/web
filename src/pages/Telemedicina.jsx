import { DATA } from "../data.js";
import { Pagina, Titulo } from "../components/Layout.jsx";

// Sección Telemedicina: videoconsultas con iDoc (VITTAL). Enlaces en DATA.config.
export default function Telemedicina() {
  const { telemedicinaUrl, telemedicinaInstructivoUrl } = DATA.config;
  return (
    <>
      <Pagina titulo="Telemedicina" bajada="Consultá con un médico por videollamada, desde tu casa o donde estés">
        <div className="grilla">
          <div className="tarjeta motivo">
            <div className="icono">💻</div>
            <h3>Videoconsulta con iDoc</h3>
            <p>
              Con iDoc, la plataforma de telemedicina de VITTAL, hablás con un médico por videollamada desde tu
              computadora o tu celular. Está incluida en todos los planes de OSMISS.
            </p>
          </div>
          <div className="tarjeta motivo">
            <div className="icono">📝</div>
            <h3>Registrate una sola vez</h3>
            <p>
              La primera vez creá tu cuenta en iDoc con tu DNI, tu número de afiliado, un email y tu celular.
              Después solo iniciás sesión.
            </p>
          </div>
          <div className="tarjeta motivo">
            <div className="icono">🩺</div>
            <h3>Iniciá tu consulta</h3>
            <p>
              Entrá a iDoc, elegí la videoconsulta y esperá a que te atienda el médico. Necesitás conexión a
              internet, cámara y micrófono.
            </p>
          </div>
        </div>
        <div className="acciones" style={{ justifyContent: "center", marginTop: 28 }}>
          <a href={telemedicinaUrl} target="_blank" rel="noopener" className="btn btn-destacado">Ir a Video Consulta</a>
          <a href={telemedicinaInstructivoUrl} className="btn btn-primario">Cómo usar iDoc (paso a paso)</a>
        </div>
      </Pagina>

      <section className="seccion seccion-alterna">
        <div className="contenedor">
          <Titulo titulo="Antes de empezar" />
          <div className="grilla">
            <div className="tarjeta">
              <h3>Tené a mano</h3>
              <ul className="lista-check">
                <li>Tu DNI y tu número de afiliado</li>
                <li>Un email al que tengas acceso</li>
                <li>Tu número de celular</li>
              </ul>
            </div>
            <div className="tarjeta">
              <h3>No es para emergencias</h3>
              <p style={{ marginBottom: 14 }}>
                Ante una urgencia o una emergencia, no uses la videoconsulta: llamá al Centro Coordinador de Urgencias.
              </p>
              <a href="#urgencias" className="btn btn-primario">Ver urgencias y emergencias</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
