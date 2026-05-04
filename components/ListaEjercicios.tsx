import "./ListaEjercicios.css";
import ItemEjercicio from "./ItemEjercicio";

export default function ListaEjercicios() {
  return (
    <div className="lista">
      <h3>Exercícios</h3>

      <ItemEjercicio img="/img1.jpg" titulo="Puxada frontal" />
      <ItemEjercicio img="/img2.jpg" titulo="Remada curvada" />
      <ItemEjercicio img="/img3.jpg" titulo="Remada unilateral" />
      <ItemEjercicio img="/img4.jpg" titulo="Levantamento terra" />
    </div>
  );
}