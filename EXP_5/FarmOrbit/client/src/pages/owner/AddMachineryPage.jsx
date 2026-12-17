import { useState } from "react";
import { FieldError, FormFeedback } from "../../components/FieldFeedback.jsx";
import { PageHeader } from "../../components/Common.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { farmApi } from "../../services/api.js";
import { toApiAvailability } from "../../services/machinery.js";
import { validateMachinery } from "../../validation/validators.js";

const categories = ["Tractor", "Harvester", "Rotavator", "Cultivator", "Plough", "Seed Drill", "Sprayer", "Other"];
const statuses = ["Available", "Rented", "Under Maintenance"];

export default function AddMachineryPage() {
  const { token, user } = useAuth();
  const [form, setForm] = useState({
    machineryName: "",
    category: "Tractor",
    description: "",
    rentalPricePerHour: "",
    location: user.location || "",
    availability: "Available",
    ownerName: user.fullName,
    contactNumber: user.phoneNumber || "",
    imageUrl: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormError("");
    setSuccess("");
  }

  async function submit(event) {
    event.preventDefault();
    setFormError("");
    setSuccess("");
    const payload = {
      ...form,
      rentalPricePerHour: Number(form.rentalPricePerHour),
      availability: toApiAvailability(form.availability),
    };
    const nextErrors = validateMachinery(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await farmApi.createMachinery(payload, token);
      setSuccess(`${response.data.machineryName} was added to your inventory.`);
      setForm((current) => ({ ...current, machineryName: "", description: "", rentalPricePerHour: "", imageUrl: "" }));
      setErrors({});
    } catch (error) {
      setFormError(error.message || "Unable to add this machinery.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader eyebrow="Grow your inventory" title="Add Machinery" text="Create a machinery listing for local farmers" />
      <form className="panel add-form" noValidate onSubmit={submit}>
        <div className="form-grid">
          <label>
            Machinery name
            <input
              aria-describedby={errors.machineryName ? "machinery-name-error" : undefined}
              aria-invalid={Boolean(errors.machineryName)}
              className={errors.machineryName ? "has-error" : ""}
              onChange={(event) => update("machineryName", event.target.value)}
              placeholder="e.g. Mahindra 575 DI"
              value={form.machineryName}
            />
            <FieldError id="machinery-name-error" message={errors.machineryName} />
          </label>
          <label>
            Category
            <select
              aria-describedby={errors.category ? "machinery-category-error" : undefined}
              aria-invalid={Boolean(errors.category)}
              className={errors.category ? "has-error" : ""}
              onChange={(event) => update("category", event.target.value)}
              value={form.category}
            >
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
            <FieldError id="machinery-category-error" message={errors.category} />
          </label>
          <label className="span-two">
            Description
            <textarea
              aria-describedby={errors.description ? "machinery-description-error" : undefined}
              aria-invalid={Boolean(errors.description)}
              className={errors.description ? "has-error" : ""}
              onChange={(event) => update("description", event.target.value)}
              placeholder="Describe capacity, condition and suitable work"
              value={form.description}
            />
            <FieldError id="machinery-description-error" message={errors.description} />
          </label>
          <label>
            Rental price per hour
            <input
              aria-describedby={errors.rentalPricePerHour ? "machinery-price-error" : undefined}
              aria-invalid={Boolean(errors.rentalPricePerHour)}
              className={errors.rentalPricePerHour ? "has-error" : ""}
              min="0.01"
              onChange={(event) => update("rentalPricePerHour", event.target.value)}
              type="number"
              value={form.rentalPricePerHour}
            />
            <FieldError id="machinery-price-error" message={errors.rentalPricePerHour} />
          </label>
          <label>
            Location
            <input
              aria-describedby={errors.location ? "machinery-location-error" : undefined}
              aria-invalid={Boolean(errors.location)}
              className={errors.location ? "has-error" : ""}
              onChange={(event) => update("location", event.target.value)}
              value={form.location}
            />
            <FieldError id="machinery-location-error" message={errors.location} />
          </label>
          <label>
            Owner name
            <input
              aria-describedby={errors.ownerName ? "machinery-owner-error" : undefined}
              aria-invalid={Boolean(errors.ownerName)}
              className={errors.ownerName ? "has-error" : ""}
              onChange={(event) => update("ownerName", event.target.value)}
              value={form.ownerName}
            />
            <FieldError id="machinery-owner-error" message={errors.ownerName} />
          </label>
          <label>
            Contact number
            <input
              aria-describedby={errors.contactNumber ? "machinery-contact-error" : undefined}
              aria-invalid={Boolean(errors.contactNumber)}
              className={errors.contactNumber ? "has-error" : ""}
              inputMode="tel"
              onChange={(event) => update("contactNumber", event.target.value)}
              type="tel"
              value={form.contactNumber}
            />
            <FieldError id="machinery-contact-error" message={errors.contactNumber} />
          </label>
          <label>
            Image URL (optional)
            <input
              aria-describedby={errors.imageUrl ? "machinery-image-error" : undefined}
              aria-invalid={Boolean(errors.imageUrl)}
              className={errors.imageUrl ? "has-error" : ""}
              onChange={(event) => update("imageUrl", event.target.value)}
              type="url"
              value={form.imageUrl}
            />
            <FieldError id="machinery-image-error" message={errors.imageUrl} />
          </label>
          <label>
            Availability
            <select
              aria-describedby={errors.availability ? "machinery-availability-error" : undefined}
              aria-invalid={Boolean(errors.availability)}
              className={errors.availability ? "has-error" : ""}
              onChange={(event) => update("availability", event.target.value)}
              value={form.availability}
            >
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            <FieldError id="machinery-availability-error" message={errors.availability} />
          </label>
        </div>
        <FormFeedback kind="error" message={formError} />
        <FormFeedback kind="success" message={success} />
        <button className="button" disabled={submitting} type="submit">
          {submitting ? "Adding machinery…" : "Add machinery"}
        </button>
      </form>
    </>
  );
}
