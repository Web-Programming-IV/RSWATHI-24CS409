import { machinery as examples } from "../data/sampleData.js";

export function toMachineryViewModel(record) {
  const example = examples.find((item) => item.category === record.category);
  return {
    id: record._id,
    name: record.machineryName,
    category: record.category,
    owner: record.ownerName,
    location: record.location,
    price: Number(record.rentalPricePerHour),
    availability: fromApiAvailability(record.availability),
    capacity: "",
    image: record.imageUrl || example?.image || "",
    description: record.description,
    contactNumber: record.contactNumber,
    imageUrl: record.imageUrl || "",
  };
}

export function fromApiAvailability(value) {
  return value === "Maintenance" ? "Under Maintenance" : value;
}

export function toApiAvailability(value) {
  return value === "Under Maintenance" ? "Maintenance" : value;
}
