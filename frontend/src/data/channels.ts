import { profile } from './profile'

/** The channel shown large, with its latest videos. */
export const show = {
  name: 'Agent Bob',
  about: 'My channel for learning to use AI in an intelligent way, with short videos on system design along the way.',
  links: [
    { name: 'YouTube', url: 'https://www.youtube.com/@ImAgentBob' },
    { name: 'Instagram', url: 'https://www.instagram.com/imagentbob/' },
  ],
}

/** Everywhere else to follow. */
export const channels = [
  { name: 'LinkedIn', url: profile.linkedin, about: 'Work updates' },
  { name: 'Medium', url: profile.medium, about: 'Long-form articles' },
  { name: 'GitHub', url: profile.github, about: 'Code' },
  { name: 'X', url: 'https://x.com/Aiswarya880931', about: 'Quick notes' },
]

export const allChannels = [...show.links, ...channels]

// The site shows this channel's latest videos on every build.
export const youtubeChannelId = 'UCfVakSUyRlobgeR1nKue21g'

// Videos to leave out. Add the id, which is the last part of the video's address.
export const hiddenVideos: string[] = []
