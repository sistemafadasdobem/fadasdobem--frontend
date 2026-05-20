import { TiragensResponsiveShell } from './TiragensResponsiveShell';

export const metadata = {
  title: 'Tiragens — Fadas do Bem',
  description:
    'Escolha entre Cruz Celta, Mesa Real, Mandala Astrológica e outras leituras de tarô para seu momento.',
};

export default function TiragensPage() {
  return (
    <main>
      <TiragensResponsiveShell />
    </main>
  );
}
