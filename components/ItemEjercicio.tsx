import "./ItemEjercicio.css";
import ImagenEjercicio from "./ImagenEjercicio";
import TextoEjercicio from "./TextoEjercicio";

interface Props {
  img: string;
  titulo: string;
}

export default function ItemEjercicio({ img, titulo }: Props) {
  return (
    <div className="item">
      <ImagenEjercicio src={img} />

      <TextoEjercicio
        titulo={titulo}
        subtitulo="3 séries x 12 repetições"
      />

      <span className="flecha">›</span>
    </div>
  );
}