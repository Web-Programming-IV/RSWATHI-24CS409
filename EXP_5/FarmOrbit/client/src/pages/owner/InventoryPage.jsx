import { useEffect, useMemo, useState } from "react";
import { FormFeedback, FieldError } from "../../components/FieldFeedback.jsx";
import { Modal, PageHeader, StatusBadge } from "../../components/Common.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { farmApi } from "../../services/api.js";
import { toApiAvailability, toMachineryViewModel } from "../../services/machinery.js";
import { validateMachinery } from "../../validation/validators.js";

const categories = ["Tractor", "Harvester", "Rotavator", "Cultivator", "Plough", "Seed Drill", "Sprayer", "Other"];
const statuses = ["Available", "Rented", "Under Maintenance"];

function toApiPayload(item) {
  return {
    machineryName: item.name,
    category: item.category,
    description: item.description,
    rentalPricePerHour: Number(item.price),
    location: item.location,
    availability: toApiAvailability(item.availability),
    ownerName: item.owner,
    contactNumber: item.contactNumber,
    imageUrl: item.imageUrl || "",
  };
}

export default function InventoryPage() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [pendingId, setPendingId] = useState("");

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

  const visible = useMemo(
    () =>
      items.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) &&
          (category === "All" || item.category === category),
      ),
    [items, search, category],
  );

  function updateSelected(field, value) {
    setSelected((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setRequestError("");
  }

  async function changeAvailability(item, value) {
    setPendingId(item.id);
    setRequestError("");
    try {
      const response = await farmApi.updateMachinery(
        item.id,
        { availability: toApiAvailability(value) },
        token,
      );
      const updated = toMachineryViewModel(response.data);
      setItems((current) => current.map((entry) => (entry.id === item.id ? updated : entry)));
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setPendingId("");
    }
  }

  async function saveSelected(event) {
    event.preventDefault();
    setRequestError("");
    const payload = toApiPayload(selected);
    const nextErrors = validateMachinery(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const response = await farmApi.updateMachinery(selected.id, payload, token);
      const updated = toMachineryViewModel(response.data);
      setItems((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setSelected(null);
      setErrors({});
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteItem) return;
    setPendingId(deleteItem.id);
    setRequestError("");
    try {
      await farmApi.deleteMachinery(deleteItem.id, token);
      setItems((current) => current.filter((item) => item.id !== deleteItem.id));
      setDeleteItem(null);
    } catch (error) {
      setRequestError(error.message);
    } finally {
      setPendingId("");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Machinery management"
        title="Manage Machinery"
        text="Search, edit and maintain your inventory"
        action="Add machinery"
        to="/owner/add-machinery"
      />
      <FormFeedback kind="error" message={requestError || loadError} />
      <div className="filter-bar">
        <label className="search-input">
          <input
            aria-label="Search machinery"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search machinery"
            value={search}
          />
        </label>
        <select aria-label="Filter by category" onChange={(event) => setCategory(event.target.value)} value={category}>
          <option>All</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      {loading && <p aria-live="polite">Loading your inventory…</p>}
      {!loading && !loadError && items.length === 0 && (
        <FormFeedback kind="success" message="Your inventory is empty. Add machinery to get started." />
      )}
      {!loading && !loadError && items.length > 0 && visible.length === 0 && (
        <p>No machinery matches this search.</p>
      )}
      {!loading && !loadError && visible.length > 0 && (
        <div className="table-card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Machinery</th><th>Category</th><th>Price/hr</th><th>Location</th><th>Availability</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.category}</td>
                    <td>{item.price}</td>
                    <td>{item.location}</td>
                    <td>
                      <select
                        aria-label={`Availability for ${item.name}`}
                        className="inline-select"
                        disabled={pendingId === item.id}
                        onChange={(event) => changeAvailability(item, event.target.value)}
                        value={item.availability}
                      >
                        {statuses.map((status) => <option key={status}>{status}</option>)}
                      </select>
                    </td>
                    <td>
                      <button className="table-action" onClick={() => setSelected({ ...item })} type="button">Edit</button>
                      <button className="table-action danger" onClick={() => setDeleteItem(item)} type="button">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <Modal onClose={() => !saving && setSelected(null)} open={Boolean(selected)} title="Edit machinery">
        {selected && (
          <form className="form-grid" noValidate onSubmit={saveSelected}>
            <label>
              Machinery name
              <input
                aria-invalid={Boolean(errors.machineryName)}
                className={errors.machineryName ? "has-error" : ""}
                onChange={(event) => updateSelected("name", event.target.value)}
                value={selected.name}
              />
              <FieldError message={errors.machineryName} />
            </label>
            <label>
              Category
              <select onChange={(event) => updateSelected("category", event.target.value)} value={selected.category}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <FieldError message={errors.category} />
            </label>
            <label className="span-two">
              Description
              <textarea
                aria-invalid={Boolean(errors.description)}
                className={errors.description ? "has-error" : ""}
                onChange={(event) => updateSelected("description", event.target.value)}
                value={selected.description}
              />
              <FieldError message={errors.description} />
            </label>
            <label>
              Rental price per hour
              <input
                aria-invalid={Boolean(errors.rentalPricePerHour)}
                className={errors.rentalPricePerHour ? "has-error" : ""}
                min="0.01"
                onChange={(event) => updateSelected("price", event.target.value)}
                type="number"
                value={selected.price}
              />
              <FieldError message={errors.rentalPricePerHour} />
            </label>
            <label>
              Location
              <input
                aria-invalid={Boolean(errors.location)}
                className={errors.location ? "has-error" : ""}
                onChange={(event) => updateSelected("location", event.target.value)}
                value={selected.location}
              />
              <FieldError message={errors.location} />
            </label>
            <label>
              Owner name
              <input
                aria-invalid={Boolean(errors.ownerName)}
                className={errors.ownerName ? "has-error" : ""}
                onChange={(event) => updateSelected("owner", event.target.value)}
                value={selected.owner}
              />
              <FieldError message={errors.ownerName} />
            </label>
            <label>
              Contact number
              <input
                aria-invalid={Boolean(errors.contactNumber)}
                className={errors.contactNumber ? "has-error" : ""}
                onChange={(event) => updateSelected("contactNumber", event.target.value)}
                value={selected.contactNumber}
              />
              <FieldError message={errors.contactNumber} />
            </label>
            <label>
              Image URL
              <input
                aria-invalid={Boolean(errors.imageUrl)}
                className={errors.imageUrl ? "has-error" : ""}
                onChange={(event) => updateSelected("imageUrl", event.target.value)}
                value={selected.imageUrl}
              />
              <FieldError message={errors.imageUrl} />
            </label>
            <label>
              Availability
              <select onChange={(event) => updateSelected("availability", event.target.value)} value={selected.availability}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
              <FieldError message={errors.availability} />
            </label>
            <div className="span-two"><FormFeedback kind="error" message={requestError} /></div>
            <button className="button span-two" disabled={saving} type="submit">
              {saving ? "Saving…" : "Save changes"}
            </button>
          </form>
        )}
      </Modal>
      <Modal onClose={() => setDeleteItem(null)} open={Boolean(deleteItem)} title="Delete machinery">
        {deleteItem && (
          <>
            <p>Remove <strong>{deleteItem.name}</strong> from your inventory?</p>
            <FormFeedback kind="error" message={requestError} />
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setDeleteItem(null)} type="button">Cancel</button>
              <button className="danger-button" disabled={pendingId === deleteItem.id} onClick={confirmDelete} type="button">
                {pendingId === deleteItem.id ? "Deleting…" : "Delete"}
              </button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
