import { Arrow } from '../components/Arrow'
import { Carousel } from '../components/Carousel'
import { channels, hiddenVideos, show } from '../data/channels'
import { content, getVideos, useLatest } from '../services/content'

export function Channels() {
  const videos = useLatest(content.videos, getVideos).filter((video) => !hiddenVideos.includes(video.id))

  return (
    <section className="section wrap" id="channels">
      <div className="show">
        <div>
          <h2>{show.name}</h2>
          <p>{show.about}</p>
          <div className="actions">
            {show.links.map((link, i) => (
              <a key={link.name} className={i ? 'button' : 'button primary'} href={link.url} rel="me noopener">
                {link.name === 'YouTube' ? 'Watch on YouTube' : `Follow on ${link.name}`}
              </a>
            ))}
          </div>
        </div>
        <Carousel label="Videos" className="videos">
          {videos.map((video) => (
            <a key={video.id} href={video.url} className={video.url.includes('/shorts/') ? 'short' : undefined}>
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" />
              <h3>{video.title}</h3>
              {video.description && <p>{video.description}</p>}
            </a>
          ))}
        </Carousel>
      </div>
      <ul className="channels">
        {channels.map((channel) => (
          <li key={channel.name}>
            <a href={channel.url} rel="me noopener"><h3>{channel.name}<Arrow /></h3><p>{channel.about}</p></a>
          </li>
        ))}
      </ul>
    </section>
  )
}
