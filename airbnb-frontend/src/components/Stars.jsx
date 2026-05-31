// Renders a star icon followed by the numeric rating and optional review count.
export default function Stars({ rating, reviews, showCount = true }) {
  const value = Number(rating || 0).toFixed(2)
  return (
    <span className="stars">
      <span className="star">★</span>
      <span className="stars-value">{value}</span>
      {showCount && reviews != null && (
        <span className="stars-reviews">({reviews} reviews)</span>
      )}
    </span>
  )
}
