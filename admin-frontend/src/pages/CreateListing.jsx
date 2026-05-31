import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ListingForm from '../components/ListingForm';
import { useToast } from '../context/ToastContext';

// Page for creating a brand new listing.
export default function CreateListing() {
  const toast = useToast();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload, isMultipart) => {
    setSubmitting(true);
    try {
      await api.post('/api/accommodations', payload, {
        headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : undefined,
      });
      toast.success('Listing created successfully');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/dashboard">Listings</Link> <span>/</span> <span>Create</span>
      </div>
      <h1 className="page-title">Create a new listing</h1>
      <p className="page-subtitle">Fill in the details below to publish your space.</p>
      <ListingForm submitting={submitting} onSubmit={handleSubmit} submitLabel="Create listing" />
    </div>
  );
}
