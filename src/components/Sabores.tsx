import { useState } from "react";
import "./Sabores.css";
import Recetas from "./Recetas"; 

const categorias = [
  {
    nombre: "Sopas y Caldos",
    platos: [
      {
        nombre: "Sopa de Maní Tradicional",
        descripcion: "Una deliciosa sopa cremosa a base de maní, perfecta para los días fríos.",
        ingredientes: [
        " 500 g de maní tostado molido",
        " 1,5 kg de carne de res",
        " 400 g de papa blanca pelada",
        " 300 g de arvejas",
        " 300 g de zanahoria picada",
        " 2 cebollas medianas",
        " 2 dientes de ajo",
        " 2 cucharadas de aceite",
        " 2 l de caldo de res",
        "1 Sal y condimentos al gusto",
        "1 Papa frita y perejil picado para decorar",
        ],
        pasos: [
           "  Tostar el maní sin quemar y molerlo.",
           "  Sofreír cebolla y ajo en aceite.",
           "  Agregar carne y dorar ligeramente.",
           "  Incorporar el maní molido y el caldo caliente.",
           "  Añadir las verduras y cocinar hasta que estén tiernas.",
           "  Sazonar con sal.",
           "  Servir caliente con papa frita y perejil.",

        ],
        imagen: "/imagenes/Sopa_de_Maní_Tradicional.jpeg",
        historia:"Originaria de los valles y el altiplano, la Sopa de Maní es uno de los platos más entrañables de Bolivia. Se dice que nació durante la época colonial, cuando las cocineras indígenas mezclaron el maní tostado —un producto sagrado de las culturas prehispánicas— con la carne y las verduras introducidas por los españoles. En la actualidad, es común encontrarla en fiestas familiares, ferias dominicales y almuerzos festivos en Cochabamba, Sucre y La Paz.",
        valor_cal:"550 kcal ",
        precio_est:"85 Bs (2025)",
      },
      {
        nombre: "Chairo Paceño",
        descripcion: "El caldo andino por excelencia, con chuño, carne y verduras.",
        ingredientes: [
        " 1,2 kg de carne de res",
        " 400 g de chuño blanco",
        " 400 g de papa blanca",
        " 300 g de zanahoria",
        " 200 g de arvejas",
        " 2 choclos desgranados",
        " 2 cebollas picadas",
        " 2 dientes de ajo",
        " 2 cucharadas de aceite",
        "1 2,5 l de agua o caldo",
        "1 Sal, comino y orégano al gusto"
        ],
        pasos: [
        " Lavar y remojar el chuño desde la noche anterior.",
        " Sofreír cebolla y ajo.",
        " Agregar carne y dorar.",
        " Incorporar agua o caldo.",
        " Añadir chuño, papas, arvejas, choclo y zanahoria.",
        " Condimentar y cocinar hasta que todo esté tierno."
        ],
        imagen: "/imagenes/Chairo_Paceño.jpeg",
        historia: "El Chairo tiene su alma en el altiplano paceño, donde el frío intenso pedía platos calientes y nutritivos. Nació como una sopa campesina elaborada con chuño, carne de res y verduras andinas. Es muy consumido durante las festividades patronales y los días de Todos Santos.",
        valor_cal: "480 kcal",
        precio_est: "70 Bs"
      },
      {
        nombre: "Fricasé de Cerdo",
        descripcion: "Potente caldo con carne de cerdo, maíz y ají, ideal para festividades.",
        ingredientes: [
        " 1,5 kg de carne de cerdo",
        " 200 g de ají amarillo molido",
        " 1 kg de mote cocido",
        " 2 cebollas",
        " 2 dientes de ajo",
        " 1 cucharadita de comino",
        " Sal al gusto",
        " Aceite para sofreír"
        ],
        pasos: [
        " Sofreír cebolla y ajo en aceite.",
        " Agregar ají amarillo y cocinar.",
        " Incorporar carne y sellar.",
        " Cubrir con agua y cocinar hasta tierna.",
        " Sazonar con sal y comino.",
        " Servir con mote y papa."
        ],
        imagen: "/imagenes/Fricasé_de_Cerdo.jpeg",
        historia: "El Fricasé de Cerdo es una joya de la cocina paceña, tradicional en celebraciones religiosas como el Gran Poder o Corpus Christi. Su origen se remonta a guisos europeos adaptados con ají amarillo boliviano.",
        valor_cal: "620 kcal",
        precio_est: "100 Bs"
      },
    ],
  },
  {
    nombre: "Platos Fuertes",
    platos: [
      {
        nombre: "Pique Macho",
        descripcion: "Trozos de carne, papas fritas, huevo y chorizo en un plato picante.",
        ingredientes: [
        " 1,2 kg de carne de res",
        " 500 g de papas fritas",
        " 3 cebollas medianas",
        " 2 tomates",
        " 2 locotos",
        " 4 salchichas",
        " Aceite, sal y condimentos al gusto",
        " Salsa soya y mostaza"
        ],
        pasos: [
        " Cortar y salpimentar carne.",
        " Freír hasta dorar.",
        " Agregar cebolla, tomate y locoto.",
        " Añadir salchichas y mezclar.",
        " Servir sobre papas con salsas."
        ],
        imagen: "/imagenes/Pique_Macho.jpeg",
        historia: "Nacido en Cochabamba en los años 70, el Pique Macho representa la generosidad valluna. Fue creado por doña Honorina para alimentar a obreros exhaustos y se convirtió en un plato emblemático nacional.",
        valor_cal: "850 kcal",
        precio_est: "110 Bs"
      },
      {
        nombre: "Silpancho Cochabambino",
        descripcion: "Carne empanizada sobre arroz y papas, con huevo y llajua.",
        ingredientes: [
        " 1,5 kg de carne de res",
        " 10 huevos",
        " 1 kg de arroz cocido",
        " 1 kg de papa frita",
        " 2 tomates picados",
        " 2 cebollas",
        " Pan molido",
        " Aceite y sal"
        ],
        pasos: [
        " Golpear carne hasta delgada.",
        " Apanar y freír.",
        " Servir con arroz, papa, huevo y ensalada."
        ],
        imagen: "/imagenes/Silpancho_Cochabambino.jpeg",
        historia: "Emblema del valle cochabambino, el Silpancho simboliza la abundancia familiar. Nació en las casas del sur de Cochabamba, donde se preparaban carnes apanadas finas acompañadas de arroz, papa y ensalada.",
        valor_cal: "900 kcal",
        precio_est: "120 Bs"
      },
      {
        nombre: "Majadito Cruceño",
        descripcion: "Arroz salteado con charque, plátano frito y huevo.",
        ingredientes: [
        " 1 kg de arroz",
        " 500 g de charque",
        " 1 cebolla",
        " 1 tomate",
        " 2 dientes de ajo",
        " Aceite o manteca",
        " Huevo frito y plátano"
        ],
        pasos: [
        " Sofreír cebolla, ajo y tomate.",
        " Agregar arroz y dorar.",
        " Cocinar con agua caliente.",
        " Añadir charque y servir con huevo y plátano."
        ],
        imagen: "/imagenes/Majadito_Cruceño.jpeg",
        historia: "El Majadito es orgullo del oriente boliviano, especialmente de Santa Cruz. De herencia misional, combina arroz frito con charque desmenuzado y se sirve tradicionalmente con huevo y plátano frito.",
        valor_cal: "680 kcal",
        precio_est: "80 Bs"
      },
    ],
  },
  {
    nombre: "Masitas y Postres",
    platos: [
      {
        nombre: "Buñuelos con Miel",
        descripcion: "Dulces y esponjosos, servidos con miel caliente.",
        ingredientes: [
        " 1 kg de harina",
        " 5 huevos",
        " 1 cucharada de levadura",
        " 500 ml de leche",
        " Aceite para freír",
        " 500 ml de miel de caña"
        ],
        pasos: [
        " Mezclar harina, huevos, levadura y leche.",
        " Dejar reposar 1 hora.",
        " Freír y servir con miel caliente."
        ],
        imagen: "/imagenes/Buñuelos_con_Miel.jpeg",
        historia: "Los buñuelos son una tradición viva en todo el país, presentes en fiestas como Navidad o Corpus Christi. Su aroma a miel simboliza unión familiar y alegría.",
        valor_cal: "400 kcal",
        precio_est: "60 Bs"
      },
      {
        nombre: "Tawa Tawas",
        descripcion: "Deliciosas masitas fritas típicas del altiplano.",
        ingredientes: [
        " 800 g de harina",
        " 4 huevos",
        " 100 g de azúcar",
        " 1 cucharadita de anís",
        " Aceite para freír",
        " Azúcar impalpable"
        ],
        pasos: [
        " Mezclar ingredientes, amasar y cortar rombos.",
        " Freír y espolvorear azúcar impalpable."
        ],
        imagen: "/imagenes/Tawa_Tawas.jpeg",
        historia: "Típicas de Cochabamba, las Tawa Tawas son un símbolo de dulzura casera y tradición, preparadas en carnavales y días festivos acompañadas de api caliente.",
        valor_cal: "350 kcal",
        precio_est: "50 Bs"
    },
      {
        nombre: "Helado de Canela",
        descripcion: "Refrescante postre paceño con sabor a canela natural.",
        ingredientes: [
        " 2 l de agua",
        " 4 ramas de canela",
        " 400 g de azúcar",
        " Jugo de 1 limón"
        ],
        pasos: [
        " Hervir agua con canela y azúcar.",
        " Añadir jugo de limón.",
        " Congelar batiendo constantemente."
        ],
        imagen: "/imagenes/Helado_de_Canela.jpeg",
        historia: "El Helado de Canela es un refresco tradicional de La Paz y Cochabamba, elaborado artesanalmente con hielo y canela. Su sabor fresco acompaña ferias y festivales.",
        valor_cal: "120 kcal",
        precio_est: "30 Bs"
    },
    ],
  },
  {
    nombre: "Bebidas Típicas",
    platos: [
      {
        nombre: "Api con Pastel",
        descripcion: "Bebida caliente de maíz morado acompañada de pastel de queso.",
        ingredientes: [
        " 1 kg de maíz morado",
        " 2 l de agua",
        " 300 g de azúcar",
        " Canela y clavo de olor",
        " 500 g de harina",
        " 300 g de queso",
        " Aceite para freír"
        ],
        pasos: [
        " Cocinar maíz con agua y especias.",
        " Agregar azúcar.",
        " Preparar pasteles con harina y queso y freír.",
        " Servir api caliente con pasteles."
        ],
        imagen: "/imagenes/Api_con_Pastel.jpeg",
        historia: "Desayuno tradicional del altiplano, el Api con Pastel combina el api morado con el pastel frito relleno de queso, símbolo de las mañanas frías paceñas y orureñas.",
        valor_cal: "450 kcal",
        precio_est: "70 Bs"
      },
      {
        nombre: "Chicha de Maíz",
        descripcion: "Bebida fermentada tradicional del valle cochabambino.",
        ingredientes: [
        "11 kg de maíz molido",
        " 4 l de agua",
        " 500 g de azúcar",
        " Canela al gusto"
        ],
        pasos: [
        " Hervir maíz en agua.",
        " Agregar azúcar y canela.",
        " Fermentar un día."
        ],
        imagen: "/imagenes/Chicha_de_Maíz.jpeg",
        historia: "La Chicha es una bebida ancestral de raíces prehispánicas, elaborada con maíz fermentado y ofrecida a la Pachamama como símbolo de gratitud. Hoy sigue presente en festividades rurales.",
        valor_cal: "200 kcal",
        precio_est: "25 Bs"
      },
      {
        nombre: "Mocochinchi",
        descripcion: "Refresco tradicional hecho con duraznos deshidratados.",
        ingredientes: [
        "12 duraznos secos",
        " 3 l de agua",
        " 400 g de azúcar",
        " 2 ramas de canela",
        " Clavo de olor"
        ],
        pasos: [
        " Hervir duraznos con canela y clavo.",
        " Agregar azúcar y cocinar.",
        " Servir frío con duraznos enteros."
        ],
        imagen: "/imagenes/Mocochinchi.jpeg",
        historia: "El Mocochinchi es una bebida tradicional boliviana a base de duraznos secos, símbolo del sabor paceño y cochabambino. Se sirve fría durante ferias y fiestas patronales.",
        valor_cal: "150 kcal",
        precio_est: "20 Bs"
      },
    ],
  },
];

export default function Sabores() {
    const [categoriaActiva, setCategoriaActiva] = useState(0);
    const [verRecetas, setVerRecetas] = useState(false);
    const categoria = categorias[categoriaActiva];  
    const manejarVerRecetas = () => {
    setVerRecetas(true);
    setTimeout(() => {
      document.getElementById("recetas")?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };
  return (
    <>
    <section className="sabores">
      <h2 className="titulo">Sabores Bolivianos Auténticos</h2>
      <p className="descripcion">
        Descubre la riqueza culinaria de Bolivia a través de nuestras recetas tradicionales y platillos emblemáticos.
        Sumérgete en un viaje de sabor y cultura.
      </p>

      <div className="sabores-contenido">
        {/* Menú lateral */}
        <aside className="categorias">
          {categorias.map((cat, i) => (
            <div
              key={i}
              className={`categoria ${categoriaActiva === i ? "activa" : ""}`}
              onClick={() => setCategoriaActiva(i)}
            >
              {cat.nombre}
              <span className="contador">{cat.platos.length}</span>
            </div>
          ))}
        </aside>

        {/* Lista dinámica de platos */}
        <div className="platos">
          {categorias[categoriaActiva].platos.map((plato, i) => (
            <div key={i} className="plato-card">
              <img src={plato.imagen} alt={plato.nombre} />
              <h3>{plato.nombre}</h3>
              <p>{plato.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="boton-ver">
        <button onClick={manejarVerRecetas}>📖 Ver Todas las Recetas</button>
         {/* <button onClick={manejarVerRecetas}>📖 Ver Todas las Recetas</button> */}
        </div>
    </section>
     
       {/* 👇 Esto debe ir dentro del mismo fragmento */}
      {verRecetas && (
        <Recetas
          categoria={categoria.nombre}
          platos={categoria.platos}
        />
      )}
    </>
  
    );
}
