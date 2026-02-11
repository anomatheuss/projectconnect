import s from "../Style.module.scss";
import InfoCard from "../../components/infoCard/InfoCard";
import acompanha from "../../assets/imagens/acompanha.png";
import mentoria from "../../assets/imagens/mentoria.png";
import experiencia from "../../assets/imagens/experiencia.png";
const Mentoria = () => {
  return (
    <main className={s.main}>
      <h1> Mentoria</h1>
      <section>
        <article>
          <InfoCard
            img={mentoria}
            alt="Imagem de uma mesa com papéis e pessoas em uma reunião"
            subtitulo="Mentoria de Carreira e Emprego"
            paragrafo="Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho. "
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={experiencia}
            alt="Imagem de pessoas em um escritório usando computadores"
            subtitulo="Compartilhe Experiência"
            paragrafo="Oriente jovens e profissionais iniciantes em sua área."
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={acompanha}
            alt="Imagem de idosos praticando esporte"
            subtitulo="Acompanhamento"
            paragrafo="Participe como guia em jornadas de aprendizado e desenvolvimento."
            textoBotao="Quero Participar"
          />
        </article>
      </section>
    </main>
  );
};

export default Mentoria;
