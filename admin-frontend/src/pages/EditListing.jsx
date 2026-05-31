import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import ListingForm from '../components/ListingForm';
import Spinner from '../components/Spinner';
import { useToast } from '../context/ToastContext';

// Page for editing an existing listing, pre-filled with current data.
export default function EditListing() {
  const { id } = useParams();
  const toast = useToast();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/api/accommodations/${id}`);
        if (active) setListing(data);
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || 'Could not load this listing.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (payload, isMultipart) => {
    setSubmitting(true);
    try {
      await api.put(`/api/accommodations/${id}`, payload, {
        headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : undefined,
      });
      toast.success('Listing updated successfully');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update listing');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner label="Loading listing..." />;

  if (error) {
    return (
      <div className="page page-narrow">
        <div className="alert alert-error">{error}</div>
        <Link to="/dashboard" className="btn btn-outline">
          Back to listings
        </Link>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/dashboard">Listings</Link> <span>/</span> <span>Edit</span>
      </div>
      <h1 className="page-title">Edit listing</h1>
      <p className="page-subtitle">Update the details and save your changes.</p>
      <ListingForm
        initial={listing}
        submitting={submitting}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
      />
    </div>
  );
}
