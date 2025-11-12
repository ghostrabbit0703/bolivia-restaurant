import "./ProductosBolivianos.css";

const productos = [
  {
    nombre: "Artesanía Tradicional",
    cantidad: "1,250 Productos",
    imagen: "/images/artesania.jpg",
  },
  {
    nombre: "Sabores Bolivianos",
    cantidad: "870 Productos",
    imagen: "/images/sabores.jpg",
  },
  {
    nombre: "Textiles y Moda",
    cantidad: "620 Productos",
    imagen: "/images/textiles.jpg",
  },
  {
    nombre: "Joyería y Accesorios",
    cantidad: "450 Productos",
    imagen: "/images/joyeria.jpg",
  },
];

export default function ProductosBolivianos() {
  return (
    <section className="productos-seccion" id="productos">
      <div className="productos-contenido">
        <h2 className="titulo-productos">Productos Bolivianos Auténticos</h2>
        <p className="descripcion-productos">
          Descubre la riqueza de Bolivia a través de nuestra selección de productos auténticos. 
          Desde artesanías hasta sabores únicos, todo lo que necesitas para una experiencia boliviana genuina.
        </p>

        <div className="grid-productos">
          {productos.map((p, i) => (
            <div className="producto-card" key={i}>
              <img src={p.imagen} alt={p.nombre} />
              <div className="producto-overlay">
                <h3>{p.nombre}</h3>
                <p>{p.cantidad}</p>
                <button className="btn-comprar">Comprar Ahora</button>
              </div>
            </div>
          ))}
        </div>

        <div className="boton-ver-mas">
          <button className="btn-ver-mas">
            <span>↗</span> Ver Más Productos
          </button>
        </div>
      </div>
    </section>
  );
}
