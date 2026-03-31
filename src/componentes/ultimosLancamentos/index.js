import { livros } from './dadosUltimosLancamentos'
import imagemLivro from '../../imagens/livro2.jpg'
import  styled  from 'styled-components'
import { Titulo } from '../titulo'
import CardRecomenda from '../recomendacao'

const UltimosLancamentosContainer =styled.section`
    background-color: #EBECEE;
    padding-bottom: 20px;
    display: flex;
    flex-direction: column;
`


const NovosLivrosContainer = styled.div`
    margin-top: 30px;
    display: flex;
    width: 100%;
    justify-content: center;
    cursor: pointer;
`

function UltimosLancamentos() {
    return(
        <UltimosLancamentosContainer>
            <Titulo 
                cor="#EB9B00"
                tamanhoFonte="36px" 
                alinhamento="center"
            >
                ÚLTIMOS LANÇAMENTOS
            </Titulo>
            <NovosLivrosContainer>
                {livros.map( livro => (
                    <img src={livro.src}/>
                ))}
            </NovosLivrosContainer>
            <CardRecomenda
                 titulo="Talvez você se interesse por:"
                 subtitulo="A Negação da Morte"
                 descricao="Um estudo antropológico sobre como a vida do homem é a constante negação da própria morte e a tentativa de alcançar o heroísmo"
                 img={imagemLivro}
            />
        </UltimosLancamentosContainer>
    )
}

export default UltimosLancamentos