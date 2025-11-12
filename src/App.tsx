import "./App.css";
import Navbar from "./components/Navbar";
import Sabores from "./components/Sabores";
import MapaSeccion from "./components/MapaSeccion";
import ProductosBolivianos from "./components/ProductosBolivianos";
import Footer from "./components/Footer";
export default function App() {
  return (
    <>
      {/* ✅ Aquí usamos el componente Navbar */}
      <Navbar />  
      <Sabores />
      <MapaSeccion /> 
      <ProductosBolivianos />
      <Footer />
    
    </>
  );
}
