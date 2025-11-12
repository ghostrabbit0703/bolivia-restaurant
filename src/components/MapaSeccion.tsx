import "./MapaSeccion.css";

export default function MapaSeccion() {
  return (
    <section className="mapa-seccion" id="mapa">
      <div className="contenido-mapa">
        <span className="etiqueta">PROMOCIÓN</span>
        <h2 className="titulo-mapa">Sabores Bolivianos Auténticos</h2>
        <p className="descripcion-mapa">
          Descubre la riqueza culinaria de Bolivia a través de nuestros restaurantes asociados. 
          Cada bocado te transportará a los Andes, el Altiplano o la Amazonía, ofreciendo una 
          experiencia gastronómica inolvidable con ingredientes frescos y recetas tradicionales.
        </p>

        <div className="contenedor-mapa">
          <iframe
            title="Mapa La Paz Bolivia"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.610782492649!2d-68.14453628509891!3d-16.5005758886288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915edf3eae0f7c41%3A0x6e12f19f2bb1b8d2!2sLa%20Paz%2C%20Bolivia!5e0!3m2!1ses!2sbo!4v1684454846720!5m2!1ses!2sbo"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
