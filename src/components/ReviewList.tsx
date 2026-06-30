import React, { useState } from 'react';
import { Star } from 'lucide-react';
import type { Review } from '../types';
import { useApp } from '../context/AppContext';

interface ReviewListProps {
  productId: string;
  reviews: Review[];
}

export const ReviewList: React.FC<ReviewListProps> = ({ productId, reviews }) => {
  const { addReview } = useApp();
  const [username, setUsername] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !comment.trim()) return;

    addReview(productId, {
      username: username.trim(),
      rating,
      comment: comment.trim()
    });

    setUsername('');
    setRating(5);
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <h2>Customer Reviews ({reviews.length})</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: reviews.length > 0 ? '1.5fr 1fr' : '1fr', gap: '40px' }}>
        <div>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', padding: '20px 0' }}>
              No reviews yet. Be the first to review this product!
            </p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="review-card glass">
                <div className="review-meta">
                  <span className="review-user">{review.username}</span>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="review-rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < review.rating ? 'currentColor' : 'none'} 
                      stroke="currentColor"
                    />
                  ))}
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="review-form glass">
          <h3 style={{ marginBottom: '20px' }}>Write a Review</h3>

          {submitted && (
            <div 
              style={{ 
                padding: '12px', 
                backgroundColor: 'var(--success-glow)', 
                color: 'var(--success)', 
                borderRadius: '8px', 
                marginBottom: '20px',
                fontSize: '0.9rem',
                fontWeight: 500
              }}
            >
              Thank you! Your review has been published.
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="username">Name</label>
            <input 
              type="text" 
              id="username"
              className="form-input" 
              placeholder="Your name" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rating</label>
            <div className="rating-select">
              {Array.from({ length: 5 }).map((_, i) => {
                const starValue = i + 1;
                return (
                  <Star
                    key={i}
                    size={24}
                    className={`rating-select-star ${
                      starValue <= (hoverRating !== null ? hoverRating : rating) ? 'active' : ''
                    }`}
                    fill={starValue <= (hoverRating !== null ? hoverRating : rating) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(null)}
                  />
                );
              })}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="comment">Comment</label>
            <textarea 
              id="comment"
              className="form-input" 
              placeholder="What did you like or dislike about this product?" 
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};
