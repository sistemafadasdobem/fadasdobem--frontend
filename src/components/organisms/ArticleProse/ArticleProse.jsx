import Link from 'next/link';
import { ArticleFigure } from '@/components/molecules/ArticleFigure';
import { ArticleVideo } from '@/components/molecules/ArticleVideo';
import { ArticleBlockquote } from '@/components/molecules/ArticleBlockquote';
import { CtaInline } from '@/components/molecules/CtaInline';

export function ArticleProse() {
  return (
    <div className="article">
      <p>
        A primeira consulta de tarot costuma chegar com uma mistura de curiosidade e nervosismo. Você
        quer respostas, mas também tem medo do que as cartas vão mostrar. A boa notícia: o tarot não
        funciona como adivinhação de filme — é um espelho. E espelhos funcionam melhor quando você
        chega com intenção, não com roteiro.
      </p>

      <h2 id="por-onde-comecar">Por onde começar</h2>
      <p>
        Antes de marcar sua consulta, vale separar um momento de calma. O tarot funciona como um
        espelho — ele reflete melhor quando você chega com clareza sobre o que quer entender.
      </p>

      <h2 id="defina-intencao">Defina sua intenção, não a resposta</h2>
      <p>
        Uma pergunta poderosa é aberta.{' '}
        <Link href="#">O que preciso saber sobre essa relação?</Link> abre caminho. &quot;Ele vai
        voltar?&quot; fecha. O tarot é um espelho que reflete melhor quando você chega com clareza,
        não com cobrança. Quanto menos roteiro, mais conteúdo.
      </p>

      <h3 id="exemplos">Exemplos de perguntas que funcionam</h3>
      <ul>
        <li>O que está pedindo a minha atenção agora?</li>
        <li>O que essa decisão diz sobre o que eu quero?</li>
        <li>Onde estou me esquecendo no meio dessa história?</li>
        <li>Que parte de mim precisa ser ouvida primeiro?</li>
      </ul>

      <ArticleBlockquote cite="Equipe Fadas do Bem">
        O tarot não prevê o futuro de forma rígida. Ele ilumina caminhos, mostra o que está em
        movimento, e devolve ao consulente o poder de escolher.
      </ArticleBlockquote>

      <h2 id="prepare-ambiente">Prepare o ambiente — mas sem ritual</h2>
      <p>
        Você não precisa acender vela, queimar incenso, nem virar para o leste. Pode, se quiser —
        mas o que importa de verdade é estar em lugar onde você consiga ouvir. Sem celular piscando,
        sem alguém atrás de você. Cinco minutos de silêncio antes da consulta valem mais que qualquer
        altar improvisado.
      </p>

      <ArticleFigure
        title="O ambiente importa mais que o ritual."
        caption="Um canto calmo de casa, fone de ouvido e a tela inteira da consulta — é o setup que basta."
      />

      <h2 id="conduzir">Como conduzir a conversa</h2>
      <p>
        Tarólogas experientes guiam a leitura, mas a consulta é diálogo. Não tenha medo de pedir
        para a taróloga voltar numa carta, aprofundar um símbolo, ou dizer que algo não fez sentido. A
        primeira frase que vier à cabeça quando uma carta aparecer normalmente é mais útil que a
        resposta &quot;correta&quot;.
      </p>

      <ArticleBlockquote>
        Eu cheguei pensando que ia ouvir sobre meu trabalho, mas o tarot quis falar sobre minha mãe.
        Não saí com resposta — saí com pergunta melhor. Foi isso que mudou a semana inteira.
      </ArticleBlockquote>

      <CtaInline />

      <h2 id="o-que-esperar">O que esperar durante a consulta</h2>
      <p>
        A consulta acontece ao vivo, no canal que você preferir. A taróloga se apresenta, faz algumas
        perguntas para entender seu momento, e propõe a tiragem mais adequada. Você pode interagir o
        tempo todo — perguntar, pedir esclarecimentos, ou aprofundar em algum ponto que tocou.
      </p>

      <ArticleVideo />

      <h4 id="modalidades">Modalidades disponíveis</h4>
      <ol>
        <li>Texto via chat — para quem prefere ler e revisitar as respostas depois</li>
        <li>Voz — para uma conversa mais fluida e calorosa</li>
        <li>Vídeo — quando você quer ver as cartas e a expressão da taróloga em tempo real</li>
      </ol>

      <p>
        Não existe escolha errada. Cada modalidade tem sua força, e você pode experimentar até
        encontrar a que mais combina com você.
      </p>

      <h3 id="depois-consulta">Depois da consulta</h3>
      <p>
        Reserve um tempinho para sentir o que ficou. Anotar as impressões logo após a leitura ajuda a
        perceber padrões com o tempo. E lembre-se: o tarot é um convite à reflexão, não uma sentença.
        As escolhas continuam sendo suas.
      </p>
    </div>
  );
}
