import s from "../Style.module.scss";
import InfoCard from "../../components/infoCard/InfoCard";
import transforma from "../../assets/imagens/transforma.png";
import empoderando from "../../assets/imagens/empoderando.png";
import carreira from "../../assets/imagens/carreira.png";
const Eventos = () => {
  return (
    <main className={s.main}>
      <h1> Eventos e Palestras</h1>
      <section>
        <article>
          <InfoCard
            img={empoderando}
            alt="Pessoas sentadas em cadeiras formando um círculo"
            subtitulo="Empoderando Jovens para o Futuro"
            paragrafo="Atividade: Palestra motivacional sobre liderança jovem e transformação social."
            segParagrafo="Impacto: Inspirar adolescentes a se tornarem agentes de mudança em suas comunidades."
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={transforma}
            alt="Pessoas em volta de um computador discutindo"
            subtitulo="Tecnologia que Transforma"
            paragrafo="Atividade: Workshop de introdução à programação e inovação digital."
            segParagrafo="Impacto: Preparar jovens para o mercado de trabalho através da tecnologia."
            textoBotao="Quero Participar"
          />
        </article>
        <article>
          <InfoCard
            img={carreira}
            alt="Mulher sentada em frente para uma sala com alunos"
            subtitulo="Carreira e Primeiro Emprego"
            paragrafo="Atividade: Palestra com profissionais de RH sobre como preparar currículo, entrevistas e postura no mercado."
            segParagrafo="Impacto: Ajudar jovens a conquistar oportunidades de trabalho."
            textoBotao="Quero Participar"
          />
        </article>
      </section>
    </main>
  );
};

export default Eventos;
