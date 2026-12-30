import { Carousel } from './Carousel'

export type Picture = { src: string; alt: string }

/** One picture, or a swipeable row when there are more. */
export function Gallery({ pictures, label }: { pictures: Picture[]; label: string }) {
  if (!pictures.length) return null
  return (
    <Carousel label={label} className="gallery">
      {pictures.map((picture) => <img key={picture.src} src={picture.src} alt={picture.alt} loading="lazy" />)}
    </Carousel>
  )
}
