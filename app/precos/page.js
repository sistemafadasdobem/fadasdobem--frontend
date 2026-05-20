import { PrecosPacotesCarousel } from '@/components/organisms/PrecosPacotesCarousel';

export const metadata = {
  title: 'Preços & pacotes — Fadas do Bem',
  description:
    'Pacotes por minutos para consulta única por voz ou texto. Veja valores e tire suas dúvidas com calma.',
};

export default function PrecosPage() {
  return (
    <main>
      <PrecosPacotesCarousel />
    </main>
  );
}
