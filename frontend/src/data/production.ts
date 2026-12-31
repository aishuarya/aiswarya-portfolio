import type { Picture } from '../components/Gallery'
import file from '../../content/production.json'
import { content } from '../services/content'
import { SHOW_DRAFTS } from './site'

// What is shown is in content/production.json. content/production.schema.json describes every field.
type Artifact = {
  name: string
  summary: string
  link?: string
  button?: string
  code?: string
  tags?: string[]
  features?: { name: string; about: string }[]
  docker?: { image: string; run?: string }
  maven?: { group: string; artifact: string }
  pictures?: Picture[]
}
/** One place to get it from. There is no link or version until it is published there. */
export type Package = { registry: string; name: string; snippet: string; version?: string; link?: string }

const released = (id: string) => content.releases.find((release) => release.id === id)?.version

function packages({ docker, maven }: Artifact): Package[] {
  const list: Package[] = []
  if (docker) {
    const version = released(`docker:${docker.image}`)
    list.push({
      registry: 'Docker Hub', name: docker.image, version,
      snippet: `${docker.run ?? 'docker pull'} ${docker.image}:${version ?? 'latest'}`,
      link: version && `https://hub.docker.com/r/${docker.image}`,
    })
  }
  if (maven) {
    const version = released(`maven:${maven.group}:${maven.artifact}`)
    list.push({
      registry: 'Maven Central', name: maven.artifact, version,
      snippet: `<dependency>\n  <groupId>${maven.group}</groupId>\n  <artifactId>${maven.artifact}</artifactId>\n  <version>${version ?? '…'}</version>\n</dependency>`,
      link: version && `https://central.sonatype.com/artifact/${maven.group}/${maven.artifact}`,
    })
  }
  return list.filter((item) => item.link || SHOW_DRAFTS)
}

export const products = (file.artifacts as Artifact[])
  .map((artifact) => ({ ...artifact, packages: packages(artifact) }))
  .filter((product) => product.link || product.packages.length)
