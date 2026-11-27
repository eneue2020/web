// Credencial digital de ejemplo que se muestra dentro de la ficha de cada plan.
// Los datos del afiliado son ficticios; el plan es el de la ficha.
export default function CredencialDigital({ plan }) {
  const numero = plan.nombre.replace(/^OSMISS-/, "");
  return (
    <div className="credencial" aria-label={"Credencial digital del plan " + plan.nombre}>
      <img className="credencial-logo" src="logos/osmiss-logo-blanco.png" alt="OSMISS" />
      <div className="credencial-datos">
        <p className="credencial-nombre">Nombre Apellido</p>
        <p className="credencial-numero">1 2 3 4 5 6 7 8 / 0</p>
        <p>Plan: OSMISS - <strong>{numero}</strong></p>
        <p>IVA</p>
      </div>
      <svg className="credencial-ondas" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M400 0 C 380 90, 260 150, 110 160 L 400 160 Z" fill="#5b66a8" />
        <path d="M400 40 C 385 110, 300 150, 190 160 L 400 160 Z" fill="#9a9cb8" />
      </svg>
    </div>
  );
}
