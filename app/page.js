import { redirect } from 'next/navigation';
import { primeiraConsultaPost } from '@/content/blog/primeira-consulta';

export default function HomePage() {
  redirect(`/blog/${primeiraConsultaPost.slug}`);
}
