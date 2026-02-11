import s from "./infoCard.module.scss";
import Swal from "sweetalert2";
const InfoCard = (props) => {
  const mostrarAlert = () => {
    Swal.fire({
      title: "Inscrito com sucesso!",
      icon: "success",
      draggable: true,
    });
  };
  return (
    <article className={s.article}>
      <img src={props.img} alt={props.alt} />
      <h2>{props.subtitulo}</h2>
      <p>{props.paragrafo}</p>
      <p>{props.segParagrafo}</p>
      <button onClick={mostrarAlert}>{props.textoBotao}</button>
    </article>
  );
};

export default InfoCard;
