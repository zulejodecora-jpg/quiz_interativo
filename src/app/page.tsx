import { redirect } from 'next/navigation'

/** A raiz não tem conteúdo próprio: o middleware decide login ou painel. */
export default function Home() {
  redirect('/quizzes')
}
