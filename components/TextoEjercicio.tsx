import "./TextoEjercicio.css";

interface Props {
  titulo: string;
  subtitulo: string;
}

export default function TextoEjercicio({ titulo, subtitulo }: Props) {
  return (
    <div>
      <h4 className="titulo">{titulo}</h4>
      <p className="subtitulo">{subtitulo}</p>
    </div>
  );
}