import "./ImagenEjercicio.css";

interface Props {
  src: string;
}

export default function ImagenEjercicio({ src }: Props) {
  return <img className="imagen" src={src} alt="ejercicio" />;
}