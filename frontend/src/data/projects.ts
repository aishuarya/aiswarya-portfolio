import type { Picture } from '../components/Gallery'

/** The large project. Put screenshots in public/project-images/. */
export const featured = {
  title: 'KitchenMate',
  repo: 'kitchenmate', // the repository's exact name on GitHub
  problem: 'There is food in the fridge, and still no idea what to cook with it.',
  built: 'An app that takes a photo of your fridge, or a typed list, reads the ingredients with a vision model and suggests recipes you can cook right now.',
  platform: 'Docker Compose starts all of it on your own computer: React, Spring Boot and Postgres. You choose the model. Anthropic and OpenAI are faster. A local one through Ollama is free and private, but needs about 16 GB of memory.',
  pictures: [ // more than one becomes swipeable
    { src: '/project-images/kitchenmate-2.webp', alt: 'Milk, sugar and mango entered as ingredients, with a Mango Cream Parfait and a Mango Oat Smoothie suggested.' },
    { src: '/project-images/kitchenmate-1.webp', alt: 'The KitchenMate start screen, with a place to add a photo of your fridge or type ingredients.' },
    { src: '/project-images/kitchenmate-3.webp', alt: 'Two recipes opened to show their ingredients and steps.' },
  ] satisfies Picture[],
}

/** Card text for your starred repositories that have no description on GitHub yet. */
export const repoNotes: Record<string, string> = {
  YoutubeAISummarizer: 'Turns a YouTube link into a short summary. It splits long transcripts into chunks, summarises each with a local Llama 3 model, then merges the results.',
  AIChatBot: 'A chat app that talks to Llama 3 running locally through Ollama, with a Spring Boot backend and a React interface.',
  YouTubeTranscriptApi: 'The small Flask service that fetches video transcripts for the summarizer.',
}
