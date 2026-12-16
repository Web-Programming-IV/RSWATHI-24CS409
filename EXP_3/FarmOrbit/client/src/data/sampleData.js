export const machinery = [
  { id: 1, name: "Mahindra 575 DI Tractor", category: "Tractor", owner: "Rajesh Kumar", location: "Coimbatore, Tamil Nadu", price: 850, availability: "Available", capacity: "45 HP", image: "https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=900&q=80", description: "Reliable 45 HP tractor suitable for ploughing, tilling and transport work." },
  { id: 2, name: "John Deere 5075 Harvester", category: "Harvester", owner: "Murugan Farms", location: "Thanjavur, Tamil Nadu", price: 1600, availability: "Available", capacity: "75 HP", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80", description: "High-efficiency harvester for paddy and cereal crops." },
  { id: 3, name: "Shaktiman Rotavator", category: "Rotavator", owner: "Selvam Agri Services", location: "Erode, Tamil Nadu", price: 650, availability: "Available", capacity: "7 ft width", image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7f1c?auto=format&fit=crop&w=900&q=80", description: "Heavy-duty rotavator for seedbed preparation and soil mixing." },
  { id: 4, name: "Fieldking Cultivator", category: "Cultivator", owner: "Anbu Machinery", location: "Salem, Tamil Nadu", price: 550, availability: "Under Maintenance", capacity: "9 tine", image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=80", description: "Nine-tine cultivator for loosening soil and weed control." },
  { id: 5, name: "Dasmesh Seed Drill", category: "Seed Drill", owner: "P. Natarajan", location: "Madurai, Tamil Nadu", price: 720, availability: "Rented", capacity: "11 row", image: "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=900&q=80", description: "Precision seed drill for uniform sowing and improved germination." },
  { id: 6, name: "ASPEE Power Sprayer", category: "Sprayer", owner: "GreenLeaf Rentals", location: "Pollachi, Tamil Nadu", price: 400, availability: "Available", capacity: "400 litre", image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=900&q=80", description: "Mounted power sprayer for crop protection over medium and large fields." }
];

export const bookings = [
  { id: "FO-1048", machinery: "Mahindra 575 DI Tractor", owner: "Rajesh Kumar", farmer: "Arun Kumar", email: "arun@example.com", date: "2026-12-18", hours: 6, amount: 5100, status: "Approved" },
  { id: "FO-1051", machinery: "John Deere Harvester", owner: "Murugan Farms", farmer: "Lakshmi Devi", email: "lakshmi@example.com", date: "2026-12-20", hours: 8, amount: 12800, status: "Pending" },
  { id: "FO-1039", machinery: "Shaktiman Rotavator", owner: "Selvam Agri Services", farmer: "Arun Kumar", email: "arun@example.com", date: "2026-12-10", hours: 5, amount: 3250, status: "Completed" },
  { id: "FO-1022", machinery: "ASPEE Power Sprayer", owner: "GreenLeaf Rentals", farmer: "Meena R.", email: "meena@example.com", date: "2026-12-08", hours: 4, amount: 1600, status: "Rejected" }
];

export const notifications = [
  { id: 1, title: "Booking approved", text: "Your Mahindra Tractor booking is approved.", time: "12 minutes ago", unread: true },
  { id: 2, title: "Rental reminder", text: "John Deere Harvester is scheduled for 20 Dec.", time: "2 hours ago", unread: true },
  { id: 3, title: "Group rental update", text: "Two new farmers joined the Paddy Harvest group.", time: "Yesterday", unread: false }
];
