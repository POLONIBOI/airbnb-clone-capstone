// Photo grid: one large lead image with up to four smaller images beside it.
export default function ImageGallery({ images = [], title }) {
  const [lead, ...rest] = images
  const thumbs = rest.slice(0, 4)

  return (
    <div className="gallery">
      <div className="gallery-lead">
        {lead && <img src={lead} alt={title} />}
      </div>
      <div className="gallery-grid">
        {thumbs.map((src, i) => (
          <div className="gallery-thumb" key={i}>
            <img src={src} alt={`${title} ${i + 2}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
