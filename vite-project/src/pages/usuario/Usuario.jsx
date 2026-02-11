import s from "./usuario.module.scss";
import { MdOutlinePlace } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
import { CiCalendar } from "react-icons/ci";
import matheus from "../../assets/imagens/matheus.jpeg";
const Usuario = () => {
  return (
    <main className={s.main}>
      <section>
        <img src={matheus} alt=" Imagem do perfil do usuario" />
        <div className={s.div}>
          <h1>Matheus Luiz</h1>
          <h2>Voluntário Ativo</h2>
          <p>
            Apaixonado por fazer a diferença na comunidade. Acredito que
            pequenas ações podem transformar vidas e estou sempre em busca de
            novas oportunidades para ajudar.
          </p>
          <ul>
            <li>
              <MdOutlinePlace size={20} />
              Recife - PE
            </li>
            <li>
              <MdOutlineEmail size={20} />
              anomatheus.l@gmail.com
            </li>
            <li>
              <CiCalendar size={20} />
              Membro desde Janeiro 2022
            </li>
          </ul>
          <div className={s.names}>
            <ul>
              <li>Educação</li>
              <li>Meio Ambiente</li>
              <li>Assistência Social</li>
              <li>Design</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Usuario;
