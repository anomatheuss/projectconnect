import s from "../Style.module.scss";
import InfoCard from "../../components/infoCard/InfoCard";
import reciclagem from "../../assets/imagens/reciclagem.png";
import tecnologia from "../../assets/imagens/tecnologia.png";
import Epinclusao from "../../assets/imagens/Epinclusao.png";
const Voluntariado = () => {
  return (
    <main className={s.main}>
      <h1> Voluntariado</h1>
      <section>
        <article>
          <InfoCard
            img={reciclagem}
            alt="Coletar materiais recicláveis"
            subtitulo="Muitrão de reciclagem"
            paragrafo="Coletar materiais recicláveis e orientar sobre descarte consciente."
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={tecnologia}
            alt="Imagem de pessoas usando o computador em uma sala de aula"
            subtitulo="Aulas de Tecnologia"
            paragrafo="Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital."
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={Epinclusao}
            alt="Imagem de idosos praticando esporte"
            subtitulo="Esporte e Inclusão"
            paragrafo="Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens."
            textoBotao="Quero Participar"
          />
        </article>
      </section>
    </main>
  );
};

export default Voluntariado;
