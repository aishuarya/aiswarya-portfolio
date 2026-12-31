import { Layout } from '../components/Layout'
import { AiProjects } from '../sections/AiProjects'
import { Articles } from '../sections/Articles'
import { Channels } from '../sections/Channels'
import { Contact } from '../sections/Contact'
import { Delivery } from '../sections/Delivery'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Posts } from '../sections/Posts'
import { Production } from '../sections/Production'
import { Puzzle } from '../sections/Puzzle'
import { Skills } from '../sections/Skills'
import { Tools } from '../sections/Tools'

export function Home() {
  return (
    <Layout>
      <Hero />
      <Puzzle />
      <Delivery />
      <Production />
      <AiProjects />
      <Experience />
      <Posts />
      <Articles />
      <Tools />
      <Channels />
      <Skills />
      <Contact />
    </Layout>
  )
}
