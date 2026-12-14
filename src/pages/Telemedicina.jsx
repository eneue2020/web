import { DATA } from "../data.js";
import { Pagina, Titulo } from "../components/Layout.jsx";

// Sección Telemedicina: videoconsultas con iDoc (VITTAL). Enlaces en DATA.config.
export default function Telemedicina() {
  const { telemedicinaUrl, telemedicinaInstructivoUrl } = DATA.config;
  return (
    <>
      <Pagina titulo="Telemedicina" bajada="Consultas médicas por videollamada, desde el hogar o desde cualquier lugar">
        <div className="grilla">
          <div className="tarjeta motivo">
            <div className="icono">💻</div>
            <h3>Videoconsulta con iDoc</h3>
            <p>
              iDoc es la plataforma de telemedicina de VITTAL. Permite realizar consultas médicas por
              videollamada desde una computadora o un teléfono celular. El servicio está incluido en todos
              los planes de OSMISS.
            </p>
          </div>
          <div className="tarjeta motivo">
            <div className="icono">📝</div>
            <h3>Registro único</h3>
            <p>
              Para el primer ingreso es necesario crear una cuenta en iDoc con el DNI, el número de afiliado,
              un correo electrónico y un número de teléfono celular. En los ingresos siguientes solo se debe
              iniciar sesión.
            </p>
          </div>
          <div className="tarjeta motivo">
            <div className="icono">🩺</div>
            <h3>Inicio de la consulta</h3>
            <p>
              Una vez dentro de iDoc, seleccione la opción de videoconsulta y aguarde la atención del médico.
              Se requiere conexión a internet, cámara y micrófono.
            </p>
          </div>
        </div>
        <div className="acciones" style={{ justifyContent: "center", marginTop: 28 }}>
          <a href={telemedicinaUrl} target="_blank" rel="noopener" className="btn btn-destacado">Ir a Video Consulta</a>
          <a href={telemedicinaInstructivoUrl} className="btn btn-primario">Instructivo de uso de iDoc</a>
        </div>
      </Pagina>

      <section className="seccion seccion-alterna">
        <div className="contenedor">
          <Titulo titulo="Antes de comenzar" />
          <div className="grilla">
            <div className="tarjeta">
              <h3>Datos necesarios</h3>
              <ul className="lista-check">
                <li>DNI y número de afiliado</li>
                <li>Un correo electrónico de uso habitual</li>
                <li>Número de teléfono celular</li>
              </ul>
            </div>
            <div className="tarjeta">
              <h3>No es un servicio de emergencias</h3>
              <p style={{ marginBottom: 14 }}>
                Ante una urgencia o una emergencia, no utilice la videoconsulta: comuníquese con el Centro
                Coordinador de Urgencias.
              </p>
              <a href="#urgencias" className="btn btn-primario">Ver urgencias y emergencias</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
