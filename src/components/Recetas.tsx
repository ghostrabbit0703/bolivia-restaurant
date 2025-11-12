import { useState } from "react";
import "./Recetas.css";

interface Plato {
  nombre: string;
  descripcion: string;
  imagen: string;
  ingredientes?: string[];
  pasos?: string[];
  historia:string;
  valor_cal:string;
  precio_est:string;
}

interface RecetasProps {
  categoria: string;
  platos: Plato[];
}

export default function Recetas({ categoria, platos }: RecetasProps) {
  const [platoSeleccionado, setPlatoSeleccionado] = useState<Plato | null>(null);

  return (
    <section id="recetas" className="recetas">
      <h2 className="titulo-recetas">Recetas de {categoria}</h2>
      <p className="descripcion-recetas">
        Explora las recetas más representativas de la categoría <b>{categoria}</b>.
        Haz clic en un plato para ver los ingredientes y pasos de preparación.
      </p>

      <div className="grid-recetas">
        {platos.map((plato, i) => (
          <div key={i} className="receta-card" onClick={() => setPlatoSeleccionado(plato)}>
            <img src={plato.imagen} alt={plato.nombre} />
            <div className="receta-info">
              <h3>{plato.nombre}</h3>
              <p>{plato.descripcion}</p>
              <button>Ver Receta Completa</button>
            </div>
          </div>
        ))}
      </div>

      {/* 🪄 MODAL DE RECETA */}
      {/* {platoSeleccionado && (
        <div className="modal-overlay" onClick={() => setPlatoSeleccionado(null)}>
          <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
            <button className="cerrar-modal" onClick={() => setPlatoSeleccionado(null)}>
              ✖
            </button>

            <h2>{platoSeleccionado.nombre}</h2>
            <img src={platoSeleccionado.imagen} alt={platoSeleccionado.nombre} />

            <h3>🧂 Ingredientes</h3>
            <ul>
              {platoSeleccionado.ingredientes?.map((ing, i) => (
                <li key={i}>{ing}</li>
              )) || <li>No hay ingredientes registrados.</li>}
            </ul>

            <h3>👨‍🍳 Preparación</h3>
            <ol>
              {platoSeleccionado.pasos?.map((paso, i) => (
                <li key={i}>{paso}</li>
              )) || <li>Sin pasos registrados aún.</li>}
            </ol>
          </div>
        </div>
      )} */}

      {platoSeleccionado && (
  <div className="modal-overlay" onClick={() => setPlatoSeleccionado(null)}>
    <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
      <button className="cerrar-modal" onClick={() => setPlatoSeleccionado(null)}>
        ✖
      </button>

      <h2>{platoSeleccionado.nombre}</h2>
      {platoSeleccionado.imagen && (
        <img
          src={platoSeleccionado.imagen}
          alt={platoSeleccionado.nombre}
          className="img-plato"
        />
      )}

      {/* 📝 Breve historia */}
      
      <section className="historia">
        <h3>📜 Breve historia</h3>
        <p>{platoSeleccionado.historia || "Sin historia disponible."}</p>
      </section>

      {/* 🧂 Ingredientes */}
      <section className="ingredientes">
        <h3>🧂 Ingredientes</h3>
        <ul>
         {/*  {platoSeleccionado.ingredientes?.length > 0 ? (
            platoSeleccionado.ingredientes.map((ing, i) => <li key={i}>{ing}</li>)
          ) : (
            <li>No hay ingredientes registrados.</li>
          )} */}
          {platoSeleccionado.ingredientes?.map((ing, i) => (
                <li key={i}>{ing}</li>
              )) || <li>No hay ingredientes registrados.</li>}
        </ul>
      </section>

      {/* 👨‍🍳 Preparación */}
      <section className="preparacion">
        <h3>👨‍🍳 Preparación</h3>
        <ol>
          {/* {platoSeleccionado.pasos?.length > 0 ? (
            platoSeleccionado.pasos.map((paso, i) => <li key={i}>{paso}</li>)
          ) : (
            <li>Sin pasos registrados aún.</li>
          )} */}
          {platoSeleccionado.pasos?.map((paso, i) => (
                <li key={i}>{paso}</li>
              )) || <li>Sin pasos registrados aún.</li>}
        </ol>
      </section>

      {/* 🔥 Información adicional */}
      <section className="info-extra">
        <p><strong>🔥 Valor calórico:</strong> {platoSeleccionado.valor_cal || "No disponible"}</p>
        <p><strong>💰 Precio estimado:</strong> {platoSeleccionado.precio_est || "No registrado"}</p>
      </section>
    </div>
  </div>
)}

    </section>
  );
}
