import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Spinner from '../components/Spinner';
import { useToast } from '../context/ToastContext';

const PLACEHOLDER = 'https://placehold.co/600x400?text=No+Image';

// Lists every accommodation with edit and delete actions.
export default function Dashboard() {
  const toast = useToast();
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/accommodations');
      setListings(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not load listings. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (listing) => {
    const confirmed = window.confirm(`Delete "${listing.title}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(listing._id);
    try {
      await api.delete(`/api/accommodations/${listing._id}`);
      toast.success('Listing deleted');
      // Refresh from the server so the list stays in sync.
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete listing');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <Spinner label="Loading listings..." />;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Your listings</h1>
          <p className="page-subtitle">
            {listings.length} {listings.length === 1 ? 'property' : 'properties'} published
          </p>
        </div>
        <Link to="/create" className="btn btn-primary">
          + Add listing
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}{' '}
          <button type="button" className="link-button" onClick={load}>
            Retry
          </button>
        </div>
      )}

      {!error && listings.length === 0 && (
        <div className="empty-state">
          <h2>No listings yet</h2>
          <p>Create your first listing to start hosting guests.</p>
          <Link to="/create" className="btn btn-primary">
            Create a listing
          </Link>
        </div>
      )}

      <div className="card-grid">
        {listings.map((listing) => {
          const image =
            Array.isArray(listing.images) && listing.images.length > 0
              ? listing.images[0]
              : PLACEHOLDER;
          return (
            <article key={listing._id} className="listing-card">
              <div className="listing-card-media">
                <img
                  src={image}
                  alt={listing.title}
                  onError={(e) => {
                    e.currentTarget.src = PLACEHOLDER;
                  }}
                />
                {listing.type && <span className="listing-badge">{listing.type}</span>}
              </div>
              <div className="listing-card-body">
                <div className="listing-card-head">
                  <h3 className="listing-card-title">{listing.title}</h3>
                  {listing.rating ? (
                    <span className="listing-rating">★ {listing.rating}</span>
                  ) : null}
                </div>
                <p className="listing-card-location">{listing.location}</p>
                <p className="listing-card-price">
                  <strong>${listing.price}</strong> / night
                </p>
                <div className="listing-card-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => navigate(`/edit/${listing._id}`)}
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(listing)}
                    disabled={deletingId === listing._id}
                  >
                    {deletingId === listing._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
