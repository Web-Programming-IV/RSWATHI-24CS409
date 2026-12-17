import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search } from "lucide-react";
import { FormFeedback, FieldError } from "../../components/FieldFeedback.jsx";
import { Modal, PageHeader, StatusBadge } from "../../components/Common.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { farmApi } from "../../services/api.js";
import { toMachineryViewModel } from "../../services/machinery.js";
import { validateBooking } from "../../validation/validators.js";
import { machinery as examples } from "../../data/sampleData.js";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function todayAsInputValue() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function MachineryCard({ item, onCompare, compared, onBook }) {
  return (
    <article className="machine-card">
      {item.image ? <img src={item.image} alt={item.name} /> : <div className="machine-image-placeholder" aria-hidden="true" />}
      <div className="machine-card-body">
        <div className="machine-card-title">
          <div>
            <span className="category-label">{item.category}</span>
            <h3>{item.name}</h3>
          </div>
          <StatusBadge status={item.availability} />
        </div>
        <p className="machine-owner">{item.owner} · {item.location}</p>
        <div className="machine-card-footer">
          <strong>{formatINR(item.price)}<small>/hour</small></strong>
          <div>
            <button
              aria-pressed={compared}
              className={`icon-button ${compared ? "selected" : ""}`}
              onClick={() => onCompare(item)}
              title="Compare"
              type="button"
            >
              ⇄
            </button>
            <Link className="small-button" to={`/farmer/machinery/${item.id}`}>View</Link>
          </div>
        </div>
      </div>
      <button className="machine-book-button" onClick={() => onBook(item)} type="button">Book now</button>
    </article>
  );
}

export default function MachineryPage() {
  const { token, user, recordBooking } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("relevance");
  const [compare, setCompare] = useState([]);
  const [bookingItem, setBookingItem] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [rentalHours, setRentalHours] = useState("1");
  const [bookingErrors, setBookingErrors] = useState({});
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    farmApi
      .listMachinery(token)
      .then((response) => {
        if (active) setItems(response.data.map(toMachineryViewModel));
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const filtered = useMemo(() => {
    let list = items.filter(
      (item) =>
        (!search ||
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.location.toLowerCase().includes(search.toLowerCase())) &&
        (category === "All" || item.category === category) &&
        (availability === "All" || item.availability === availability),
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [items, search, category, availability, sort]);

  function openBooking(item) {
    setBookingItem(item);
    setBookingDate("");
    setRentalHours("1");
    setBookingErrors({});
    setBookingError("");
    setBookingSuccess("");
  }

  function closeBooking() {
    if (!submitting) setBookingItem(null);
  }

  function toggleCompare(item) {
    setCompare((current) =>
      current.some((selected) => selected.id === item.id)
        ? current.filter((selected) => selected.id !== item.id)
        : current.length < 3
          ? [...current, item]
          : current,
    );
  }

  async function submitBooking(event) {
    event.preventDefault();
    setBookingError("");
    setBookingSuccess("");
    const values = {
      machineryId: bookingItem?.id,
      bookingDate,
      rentalHours,
    };
    const errors = validateBooking(values);
    setBookingErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await farmApi.createBooking(
        {
          machineryId: bookingItem.id,
          farmerName: user.fullName,
          farmerEmail: user.email,
          bookingDate,
          rentalHours: Number(rentalHours),
        },
        token,
      );
      recordBooking({ ...response.data, ownerName: bookingItem.owner });
      setBookingSuccess(
        `Booking request submitted. Estimated total: ${formatINR(response.data.totalCost)}.`,
      );
    } catch (error) {
      setBookingError(error.message || "Unable to submit the booking request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Discover equipment"
        title="Find Machinery"
        text="Search available agricultural equipment near you"
      />
      <div className="filter-bar">
        <label className="search-input">
          <Search size={17} />
          <input
            aria-label="Search machinery or location"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search machinery or location"
            value={search}
          />
        </label>
        <select aria-label="Filter by category" onChange={(event) => setCategory(event.target.value)} value={category}>
          <option>All</option>
          {["Tractor", "Harvester", "Rotavator", "Cultivator", "Plough", "Seed Drill", "Sprayer", "Other"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select aria-label="Filter by availability" onChange={(event) => setAvailability(event.target.value)} value={availability}>
          <option>All</option>
          <option>Available</option>
          <option>Rented</option>
          <option>Under Maintenance</option>
        </select>
        <select aria-label="Sort machinery" onChange={(event) => setSort(event.target.value)} value={sort}>
          <option value="relevance">Sort: Relevance</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>
      {loading && <p aria-live="polite">Loading machinery…</p>}
      {!loading && loadError && <FormFeedback kind="error" message={loadError} />}
      {!loading && !loadError && items.length === 0 && (
        <FormFeedback kind="success" message="No machinery listings are available yet." />
      )}
      {!loading && !loadError && items.length > 0 && filtered.length === 0 && (
        <p>No listings match these filters. Try changing your search.</p>
      )}
      {!loading && !loadError && filtered.length > 0 && (
        <div className="machine-grid">
          {filtered.map((item) => (
            <MachineryCard
              compared={compare.some((selected) => selected.id === item.id)}
              item={item}
              key={item.id}
              onBook={openBooking}
              onCompare={toggleCompare}
            />
          ))}
        </div>
      )}
      {compare.length > 0 && (
        <div className="compare-dock">
          <strong>{compare.length} selected</strong>
          {compare.map((item) => <span key={item.id}>{item.name}</span>)}
        </div>
      )}
      <Modal onClose={closeBooking} open={Boolean(bookingItem)} title="Booking request">
        {bookingItem && (
          <form className="form-grid" noValidate onSubmit={submitBooking}>
            <p className="span-two">
              Request <strong>{bookingItem.name}</strong> at {formatINR(bookingItem.price)}/hour.
            </p>
            <label>
              Booking date
              <input
                aria-describedby={bookingErrors.bookingDate ? "booking-date-error" : undefined}
                aria-invalid={Boolean(bookingErrors.bookingDate)}
                className={bookingErrors.bookingDate ? "has-error" : ""}
                min={todayAsInputValue()}
                onChange={(event) => setBookingDate(event.target.value)}
                type="date"
                value={bookingDate}
              />
              <FieldError id="booking-date-error" message={bookingErrors.bookingDate} />
            </label>
            <label>
              Rental hours
              <input
                aria-describedby={bookingErrors.rentalHours ? "booking-hours-error" : undefined}
                aria-invalid={Boolean(bookingErrors.rentalHours)}
                className={bookingErrors.rentalHours ? "has-error" : ""}
                min="1"
                onChange={(event) => setRentalHours(event.target.value)}
                type="number"
                value={rentalHours}
              />
              <FieldError id="booking-hours-error" message={bookingErrors.rentalHours} />
            </label>
            <div className="span-two">
              <FormFeedback kind="error" message={bookingError} />
              <FormFeedback kind="success" message={bookingSuccess} />
            </div>
            <button className="button full span-two" disabled={submitting || Boolean(bookingSuccess)} type="submit">
              {submitting ? "Submitting…" : bookingSuccess ? "Request submitted" : "Submit booking request"}
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}

export function MachineryDetailsPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const example = examples.find((item) => String(item.id) === id);
  const [item, setItem] = useState(example || null);
  const [loading, setLoading] = useState(!example);
  const [error, setError] = useState("");

  useEffect(() => {
    if (example) return undefined;
    let active = true;
    setLoading(true);
    setError("");
    farmApi
      .getMachinery(id, token)
      .then((response) => {
        if (active) setItem(toMachineryViewModel(response.data));
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [example, id, token]);

  if (loading) return <p aria-live="polite">Loading machinery details…</p>;
  if (error) return <FormFeedback kind="error" message={error} />;
  if (!item) return <FormFeedback kind="error" message="Machinery details are unavailable." />;

  return (
    <>
      <Link className="back-link" to="/farmer/machinery">← Back to machinery</Link>
      <div className="detail-grid">
        {item.image && <img className="detail-image" src={item.image} alt={item.name} />}
        <section className="detail-panel">
          <span className="category-label">{item.category}</span>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
          <div className="detail-specs">
            {item.capacity && <span><small>Capacity</small><strong>{item.capacity}</strong></span>}
            <span><small>Location</small><strong>{item.location}</strong></span>
            <span><small>Rental price</small><strong>{formatINR(item.price)}/hour</strong></span>
          </div>
          <div className="owner-strip">
            <div className="avatar">FO</div>
            <div><strong>{item.owner}</strong><small>Machinery owner</small></div>
          </div>
          <StatusBadge status={item.availability} />
          <Link className="button full detail-book" to="/farmer/machinery">Find and request a booking</Link>
        </section>
      </div>
    </>
  );
}
