import { useState } from 'react';

const TYPE_OPTIONS = [
  'Entire home',
  'Private room',
  'Shared room',
  'Apartment',
  'Cabin',
  'Villa',
  'Cottage',
];

// Default empty shape used when creating a new listing.
const EMPTY = {
  title: '',
  location: '',
  description: '',
  type: 'Entire home',
  bedrooms: '',
  bathrooms: '',
  guests: '',
  price: '',
  amenities: '',
  imageUrls: '',
  weeklyDiscount: '',
  cleaningFee: '',
  serviceFee: '',
  occupancyTaxes: '',
};

// Builds the initial form values from an existing listing (used by edit).
function fromListing(listing) {
  if (!listing) return { ...EMPTY };
  return {
    title: listing.title ?? '',
    location: listing.location ?? '',
    description: listing.description ?? '',
    type: listing.type ?? 'Entire home',
    bedrooms: listing.bedrooms ?? '',
    bathrooms: listing.bathrooms ?? '',
    guests: listing.guests ?? '',
    price: listing.price ?? '',
    amenities: Array.isArray(listing.amenities) ? listing.amenities.join(', ') : '',
    imageUrls: Array.isArray(listing.images) ? listing.images.join(', ') : '',
    weeklyDiscount: listing.weeklyDiscount ?? '',
    cleaningFee: listing.cleaningFee ?? '',
    serviceFee: listing.serviceFee ?? '',
    occupancyTaxes: listing.occupancyTaxes ?? '',
  };
}

// Shared form used for both creating and editing a listing.
export default function ListingForm({ initial, submitting, onSubmit, submitLabel = 'Save listing' }) {
  const [values, setValues] = useState(() => fromListing(initial));
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Clear the field error as soon as the user edits it.
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleFiles = (e) => {
    setFiles(Array.from(e.target.files || []));
  };

  // Validate required fields and numeric ranges before submitting.
  const validate = () => {
    const next = {};
    const requireText = (key, label) => {
      if (!String(values[key]).trim()) next[key] = `${label} is required`;
    };
    const requireNumber = (key, label, { min = 0, allowZero = true } = {}) => {
      const raw = String(values[key]).trim();
      if (raw === '') {
        next[key] = `${label} is required`;
        return;
      }
      const num = Number(raw);
      if (Number.isNaN(num)) {
        next[key] = `${label} must be a number`;
      } else if (num < min || (!allowZero && num === 0)) {
        next[key] = `${label} must be ${allowZero ? `${min} or more` : 'greater than 0'}`;
      }
    };

    requireText('title', 'Title');
    requireText('location', 'Location');
    requireText('description', 'Description');
    if (values.description.trim() && values.description.trim().length < 20) {
      next.description = 'Description should be at least 20 characters';
    }
    requireText('type', 'Property type');
    requireNumber('bedrooms', 'Bedrooms', { min: 0 });
    requireNumber('bathrooms', 'Bathrooms', { min: 0 });
    requireNumber('guests', 'Guests', { min: 1, allowZero: false });
    requireNumber('price', 'Price', { min: 1, allowZero: false });

    // Optional fee fields: only validate when provided.
    ['weeklyDiscount', 'cleaningFee', 'serviceFee', 'occupancyTaxes'].forEach((key) => {
      const raw = String(values[key]).trim();
      if (raw !== '' && (Number.isNaN(Number(raw)) || Number(raw) < 0)) {
        next[key] = 'Must be a non-negative number';
      }
    });
    if (values.weeklyDiscount !== '' && Number(values.weeklyDiscount) > 100) {
      next.weeklyDiscount = 'Discount cannot exceed 100%';
    }

    // At least one image is expected: either a URL or an uploaded file.
    const hasUrl = values.imageUrls.trim() !== '';
    if (!hasUrl && files.length === 0) {
      next.images = 'Add at least one image (upload a file or paste a URL)';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // When files are present we send multipart, otherwise plain JSON.
    if (files.length > 0) {
      const fd = new FormData();
      fd.append('title', values.title.trim());
      fd.append('location', values.location.trim());
      fd.append('description', values.description.trim());
      fd.append('type', values.type);
      fd.append('bedrooms', values.bedrooms);
      fd.append('bathrooms', values.bathrooms);
      fd.append('guests', values.guests);
      fd.append('price', values.price);
      fd.append('amenities', values.amenities.trim());
      fd.append('weeklyDiscount', values.weeklyDiscount || 0);
      fd.append('cleaningFee', values.cleaningFee || 0);
      fd.append('serviceFee', values.serviceFee || 0);
      fd.append('occupancyTaxes', values.occupancyTaxes || 0);
      if (values.imageUrls.trim()) {
        fd.append('images', values.imageUrls.trim());
      }
      files.forEach((file) => fd.append('images', file));
      onSubmit(fd, true);
      return;
    }

    const payload = {
      title: values.title.trim(),
      location: values.location.trim(),
      description: values.description.trim(),
      type: values.type,
      bedrooms: Number(values.bedrooms),
      bathrooms: Number(values.bathrooms),
      guests: Number(values.guests),
      price: Number(values.price),
      amenities: values.amenities
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
      images: values.imageUrls
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean),
      weeklyDiscount: Number(values.weeklyDiscount) || 0,
      cleaningFee: Number(values.cleaningFee) || 0,
      serviceFee: Number(values.serviceFee) || 0,
      occupancyTaxes: Number(values.occupancyTaxes) || 0,
    };
    onSubmit(payload, false);
  };

  return (
    <form className="listing-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">Basics</h2>

        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="Cozy loft in the city center"
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="field">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            value={values.location}
            onChange={handleChange}
            placeholder="Cape Town, South Africa"
          />
          {errors.location && <span className="field-error">{errors.location}</span>}
        </div>

        <div className="field">
          <label htmlFor="type">Property type</label>
          <select id="type" name="type" value={values.type} onChange={handleChange}>
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.type && <span className="field-error">{errors.type}</span>}
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={values.description}
            onChange={handleChange}
            placeholder="Tell guests what makes your place special..."
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Capacity</h2>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="bedrooms">Bedrooms</label>
            <input
              id="bedrooms"
              name="bedrooms"
              type="number"
              min="0"
              value={values.bedrooms}
              onChange={handleChange}
            />
            {errors.bedrooms && <span className="field-error">{errors.bedrooms}</span>}
          </div>
          <div className="field">
            <label htmlFor="bathrooms">Bathrooms</label>
            <input
              id="bathrooms"
              name="bathrooms"
              type="number"
              min="0"
              value={values.bathrooms}
              onChange={handleChange}
            />
            {errors.bathrooms && <span className="field-error">{errors.bathrooms}</span>}
          </div>
          <div className="field">
            <label htmlFor="guests">Guests</label>
            <input
              id="guests"
              name="guests"
              type="number"
              min="1"
              value={values.guests}
              onChange={handleChange}
            />
            {errors.guests && <span className="field-error">{errors.guests}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Pricing</h2>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="price">Price per night ($)</label>
            <input
              id="price"
              name="price"
              type="number"
              min="1"
              value={values.price}
              onChange={handleChange}
            />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>
          <div className="field">
            <label htmlFor="weeklyDiscount">Weekly discount (%)</label>
            <input
              id="weeklyDiscount"
              name="weeklyDiscount"
              type="number"
              min="0"
              value={values.weeklyDiscount}
              onChange={handleChange}
            />
            {errors.weeklyDiscount && (
              <span className="field-error">{errors.weeklyDiscount}</span>
            )}
          </div>
          <div className="field">
            <label htmlFor="cleaningFee">Cleaning fee ($)</label>
            <input
              id="cleaningFee"
              name="cleaningFee"
              type="number"
              min="0"
              value={values.cleaningFee}
              onChange={handleChange}
            />
            {errors.cleaningFee && <span className="field-error">{errors.cleaningFee}</span>}
          </div>
          <div className="field">
            <label htmlFor="serviceFee">Service fee ($)</label>
            <input
              id="serviceFee"
              name="serviceFee"
              type="number"
              min="0"
              value={values.serviceFee}
              onChange={handleChange}
            />
            {errors.serviceFee && <span className="field-error">{errors.serviceFee}</span>}
          </div>
          <div className="field">
            <label htmlFor="occupancyTaxes">Occupancy taxes ($)</label>
            <input
              id="occupancyTaxes"
              name="occupancyTaxes"
              type="number"
              min="0"
              value={values.occupancyTaxes}
              onChange={handleChange}
            />
            {errors.occupancyTaxes && (
              <span className="field-error">{errors.occupancyTaxes}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Amenities & photos</h2>

        <div className="field">
          <label htmlFor="amenities">Amenities</label>
          <input
            id="amenities"
            name="amenities"
            value={values.amenities}
            onChange={handleChange}
            placeholder="Wifi, Kitchen, Pool, Free parking"
          />
          <span className="field-hint">Separate each amenity with a comma.</span>
        </div>

        <div className="field">
          <label htmlFor="imageFiles">Upload photos</label>
          <input
            id="imageFiles"
            name="imageFiles"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
          />
          {files.length > 0 && (
            <span className="field-hint">{files.length} file(s) selected</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="imageUrls">Image URLs (fallback)</label>
          <input
            id="imageUrls"
            name="imageUrls"
            value={values.imageUrls}
            onChange={handleChange}
            placeholder="https://example.com/photo1.jpg, https://example.com/photo2.jpg"
          />
          <span className="field-hint">Comma-separated. Used if you do not upload files.</span>
          {errors.images && <span className="field-error">{errors.images}</span>}
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
