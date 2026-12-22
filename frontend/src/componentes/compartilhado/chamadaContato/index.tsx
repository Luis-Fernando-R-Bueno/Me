import LinkExterno from '../linkExterno'
import LogoRede from '../logoRede'
import { REDES_DO_AUTOR } from '../redesDados'
import './styles.css'

// O bloco preto do fim da pagina inicial e do About me: o convite para conversar e os perfis do
// autor em botoes, o primeiro preenchido de lima e o outro com contorno claro.
function ChamadaContato() {
  return (
    <section className="conteudo" aria-labelledby="chamada-contato-titulo">
      <div className="chamada-contato">
        <div>
          <h2 className="chamada-contato__titulo" id="chamada-contato-titulo">
            Vamos conversar?
          </h2>
          <p className="chamada-contato__texto">Me chame no Instagram ou veja os meus projetos no GitHub.</p>
        </div>
        <div className="chamada-contato__acoes">
          {REDES_DO_AUTOR.map((rede, posicao) => (
            <LinkExterno
              key={rede.nome}
              href={rede.endereco}
              className={`botao ${posicao === 0 ? 'chamada-contato__botao--claro' : 'chamada-contato__botao--contorno'}`}
            >
              <LogoRede rede={rede} />
              {rede.nome}
            </LinkExterno>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ChamadaContato
