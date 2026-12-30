import type { Picture } from '../components/Gallery'
import file from '../../content/tools.json'
import { SHOW_DRAFTS } from './site'

// The tools themselves are in content/tools.json. content/tools.schema.json describes every field.
export type Tool = {
  name: string
  summary: string
  link?: string
  button?: string
  tags?: string[]
  features?: { name: string; about: string }[]
  pictures?: Picture[]
}

export const tools = (file.tools as Tool[]).filter((tool) => tool.link || SHOW_DRAFTS)
