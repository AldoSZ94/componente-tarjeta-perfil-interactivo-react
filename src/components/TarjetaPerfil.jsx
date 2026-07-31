import './TarjetaPerfil.css';

import { useState } from 'react';

function TarjetaPerfil({ nombre, profesion, biografia, habilidades }) {
  const [siguiendo, setSiguiendo] = useState(false);
  return (
    <div className="tarjeta">
      <h2 className="tarjeta__nombre">{nombre}</h2>
      <p className="tarjeta__profesion">{profesion}</p>
      <p className="tarjeta__biografia">{biografia}</p>
      <ul className="tarjeta__habilidades">
        {habilidades.map((habilidad) => (
          <li className="tarjeta__habilidad" key={habilidad}>
            {habilidad}
          </li>
        ))}
      </ul>
      <button
        className={`tarjeta__boton ${siguiendo ? 'tarjeta__boton--activo' : ''}`}
        onClick={() => setSiguiendo(!siguiendo)}>
        {siguiendo ? 'Siguiendo' : 'Seguir'}
      </button>
    </div>
  );
}

export default TarjetaPerfil;
