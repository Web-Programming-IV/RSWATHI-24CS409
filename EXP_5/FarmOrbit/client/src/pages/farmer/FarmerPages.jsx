import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { BarChart3, CalendarDays, CheckCircle2, Clock3, IndianRupee, Leaf, MapPin, Search, Tractor, Users } from "lucide-react";
import { machinery as initialMachinery, bookings as initialBookings, notifications } from "../../data/sampleData.js";
import { Modal, PageHeader, StatCard, StatusBadge } from "../../components/Common.jsx";
import MachineryPage, { MachineryDetailsPage } from "./MachineryPage.jsx";
import BookingsPage from "./BookingsPage.jsx";

const formatINR = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

function MachineryCard({ item, onCompare, compared }) {
  return <article className="machine-card"><img src={item.image} alt={item.name} /><div className="machine-card-body"><div className="machine-card-title"><div><span className="category-label">{item.category}</span><h3>{item.name}</h3></div><StatusBadge status={item.availability} /></div><p className="machine-owner">{item.owner} · {item.location}</p><div className="machine-card-footer"><strong>{formatINR(item.price)}<small>/hour</small></strong><div><button className={`icon-button ${compared ? "selected" : ""}`} onClick={() => onCompare(item)} title="Compare">⇄</button><Link className="small-button" to={`/farmer/machinery/${item.id}`}>View</Link></div></div></div></article>;
}

function Dashboard() {
  return <><PageHeader eyebrow="Wednesday, 16 December" title="Welcome back, Arun" text="Coimbatore, Tamil Nadu" /><div className="stat-grid"><StatCard icon={<CalendarDays />} label="Total bookings" value="12" detail="+2 this month" /><StatCard icon={<Clock3 />} label="Active bookings" value="3" detail="2 starting soon" tone="green" /><StatCard icon={<CheckCircle2 />} label="Completed" value="8" detail="This season" /><StatCard icon={<IndianRupee />} label="Pending requests" value="1" detail="Awaiting approval" /></div><section className="dashboard-grid"><div className="panel"><div className="panel-heading"><div><p className="eyebrow">Suggested for your field</p><h2>Recommended machinery</h2></div><Link to="/farmer/recommendations">View all</Link></div><div className="recommendation-list">{initialMachinery.slice(0,3).map(m => <Link className="recommendation-row" key={m.id} to={`/farmer/machinery/${m.id}`}><img src={m.image} alt="" /><div><h3>{m.name}</h3><p>{m.category} · {m.location}</p></div><strong>{formatINR(m.price)}/hr</strong></Link>)}</div></div><div className="panel quick-panel"><p className="eyebrow">Quick actions</p><h2>Get work moving</h2><div className="quick-actions"><Link to="/farmer/machinery"><Tractor />Find machinery</Link><Link to="/farmer/bookings"><CalendarDays />My bookings</Link><Link to="/farmer/cost-estimator"><IndianRupee />Cost estimator</Link><Link to="/farmer/group-rentals"><Users />Join group rental</Link></div></div></section></>;
}

function Machinery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("relevance");
  const [compare, setCompare] = useState([]);
  const [bookingItem, setBookingItem] = useState(null);
  const [localBookings, setLocalBookings] = useState(initialBookings);
  const filtered = useMemo(() => {
    let list = initialMachinery.filter(m => (!search || m.name.toLowerCase().includes(search.toLowerCase()) || m.location.toLowerCase().includes(search.toLowerCase())) && (category === "All" || m.category === category) && (availability === "All" || m.availability === availability));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [search, category, availability, sort]);
  function toggleCompare(item) { setCompare(prev => prev.some(m => m.id === item.id) ? prev.filter(m => m.id !== item.id) : prev.length < 3 ? [...prev,item] : prev); }
  return <><PageHeader eyebrow="Discover equipment" title="Find Machinery" text="Search available agricultural equipment near you" /><div className="filter-bar"><label className="search-input"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search machinery or location" /></label><select value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{["Tractor","Harvester","Rotavator","Cultivator","Plough","Seed Drill","Sprayer","Other"].map(x => <option key={x}>{x}</option>)}</select><select value={availability} onChange={e => setAvailability(e.target.value)}><option>All</option><option>Available</option><option>Rented</option><option>Under Maintenance</option></select><select value={sort} onChange={e => setSort(e.target.value)}><option value="relevance">Sort: Relevance</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div><div className="machine-grid">{filtered.map(m => <div key={m.id}><MachineryCard item={m} onCompare={toggleCompare} compared={compare.some(x => x.id === m.id)} /><button className="machine-book-button" onClick={() => setBookingItem(m)}>Book now</button></div>)}</div>{compare.length > 0 && <div className="compare-dock"><strong>{compare.length} selected</strong>{compare.map(m => <span key={m.id}>{m.name}</span>)}</div>}<Modal open={Boolean(bookingItem)} title="Demonstration booking" onClose={() => setBookingItem(null)}>{bookingItem && <><p><strong>{bookingItem.name}</strong></p><div className="form-grid"><label>Booking date<input type="date" defaultValue="2026-12-18" /></label><label>Rental hours<input type="number" min="1" defaultValue="4" /></label></div><p className="estimate">Estimated cost: <strong>{formatINR(bookingItem.price * 4)}</strong></p><button className="button full" onClick={() => {setLocalBookings([...localBookings,{id:`FO-${1100+localBookings.length}`,machinery:bookingItem.name,owner:bookingItem.owner,date:"2026-12-18",hours:4,amount:bookingItem.price*4,status:"Pending"}]);setBookingItem(null)}}>Submit booking request</button></>}</Modal></>;
}

function MachineryDetails() {
  const { id } = useParams();
  const item = initialMachinery.find(m => m.id === Number(id)) || initialMachinery[0];
  return <><Link className="back-link" to="/farmer/machinery">← Back to machinery</Link><div className="detail-grid"><img className="detail-image" src={item.image} alt={item.name} /><section className="detail-panel"><span className="category-label">{item.category}</span><h1>{item.name}</h1><p>{item.description}</p><div className="detail-specs"><span><small>Capacity</small><strong>{item.capacity}</strong></span><span><small>Location</small><strong>{item.location}</strong></span><span><small>Rental price</small><strong>{formatINR(item.price)}/hour</strong></span></div><div className="owner-strip"><div className="avatar">RK</div><div><strong>{item.owner}</strong><small>Verified machinery owner</small></div></div><StatusBadge status={item.availability} /><button className="button full detail-book">Request booking</button></section></div></>;
}

function Bookings() {
  const [items, setItems] = useState(initialBookings.filter(b => b.farmer === "Arun Kumar"));
  const [selected, setSelected] = useState(null);
  return <><PageHeader eyebrow="Rental activity" title="My Bookings" text="Track and manage your machinery reservations" /><div className="table-card"><div className="table-wrap"><table><thead><tr><th>Booking ID</th><th>Machinery</th><th>Owner</th><th>Date</th><th>Hours</th><th>Cost</th><th>Status</th><th>Action</th></tr></thead><tbody>{items.map(b => <tr key={b.id}><td>{b.id}</td><td><strong>{b.machinery}</strong></td><td>{b.owner}</td><td>{b.date}</td><td>{b.hours} hrs</td><td>{formatINR(b.amount)}</td><td><StatusBadge status={b.status} /></td><td><button className="table-action" onClick={() => setSelected(b)}>View</button></td></tr>)}</tbody></table></div></div><Modal open={Boolean(selected)} title={`Booking ${selected?.id || ""}`} onClose={() => setSelected(null)}>{selected && <><p><strong>{selected.machinery}</strong></p><div className="detail-specs"><span><small>Date</small><strong>{selected.date}</strong></span><span><small>Duration</small><strong>{selected.hours} hours</strong></span><span><small>Total</small><strong>{formatINR(selected.amount)}</strong></span></div>{selected.status !== "Completed" && <button className="danger-button" onClick={() => {setItems(items.map(i => i.id === selected.id ? {...i,status:"Rejected"} : i));setSelected(null)}}>Cancel demonstration request</button>}</>}</Modal></>;
}

function Recommendations() {
  return <><PageHeader eyebrow="Smart field-to-machine matching" title="Smart Recommendations" text="Recommendations use crop, activity and field requirements in this demonstration" /><div className="recommendation-form panel"><div className="form-grid"><label>Crop type<select><option>Paddy</option><option>Sugarcane</option><option>Maize</option><option>Cotton</option></select></label><label>Farming activity<select><option>Harvesting</option><option>Ploughing</option><option>Seed sowing</option><option>Spraying</option></select></label><label>Field size<input type="number" defaultValue="4" /><small>Acres</small></label><label>Location<input defaultValue="Coimbatore" /></label></div></div><div className="machine-grid">{initialMachinery.slice(0,4).map(m => <article className="machine-card" key={m.id}><img src={m.image} alt={m.name} /><div className="machine-card-body"><span className="category-label">{m.category}</span><h3>{m.name}</h3><p className="match-reason"><Leaf size={14}/> Suitable for your field size and {m.category.toLowerCase()} requirement</p><div className="machine-card-footer"><strong>{formatINR(m.price)}/hr</strong><Link className="small-button" to={`/farmer/machinery/${m.id}`}>View details</Link></div></div></article>)}</div></>;
}

function GroupRentals() {
  const [joined, setJoined] = useState([]);
  const groups = [
    ["Paddy harvest", "John Deere Harvester", 6, 8, 12800, "20 Dec"],
    ["Rotavator sharing", "Shaktiman Rotavator", 4, 3, 3250, "18 Dec"],
    ["Seed sowing", "Dasmesh Seed Drill", 5, 5, 3600, "22 Dec"]
  ];
  return <><PageHeader eyebrow="Share cost, share capacity" title="Group Rentals" text="Join nearby farmers for a shared rental" /><div className="group-grid">{groups.map((g,i) => <article className="group-card" key={g[0]}><div className="group-icon"><Users /></div><span className="category-label">{g[0]}</span><h3>{g[1]}</h3><div className="group-stats"><span><strong>{g[2]}</strong><small>Farmers</small></span><span><strong>{g[3]} acres</strong><small>Group field</small></span><span><strong>{formatINR(g[4]/g[2])}</strong><small>Per farmer</small></span></div><p>Total rental cost: <strong>{formatINR(g[4])}</strong></p><p>Rental date: <strong>{g[5]}</strong></p><button className={joined.includes(i) ? "joined-button" : "button full"} onClick={() => setJoined(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev,i])}>{joined.includes(i) ? "Joined" : "Join group"}</button></article>)}</div></>;
}

function Operators() {
  const operators = [["R. Karthik","8 years","Tractor & harvester","Coimbatore"],["S. Priya","6 years","Sprayer & seed drill","Pollachi"],["M. Ganesh","10 years","All machinery","Erode"]];
  return <><PageHeader eyebrow="Experienced local help" title="Find Operators" text="Browse agricultural operators available near you" /><div className="operator-grid">{operators.map(o => <article className="operator-card" key={o[0]}><div className="avatar operator-avatar">{o[0].split(" ").map(x=>x[0]).join("")}</div><h3>{o[0]}</h3><p>{o[1]} experience</p><span className="category-label">{o[2]}</span><p><MapPin size={15}/> {o[3]}</p><StatusBadge status="Available" /><button className="button full" onClick={() => alert("Demonstration contact request sent.")}>Contact operator</button></article>)}</div></>;
}

function Transport() {
  const [pickup,setPickup] = useState("Coimbatore");
  const [delivery,setDelivery] = useState("Pollachi");
  const cost = pickup === delivery ? 0 : 2400;
  return <><PageHeader eyebrow="Machinery assistance" title="Transport Services" text="Estimate transport for machinery delivery" /><div className="transport-grid"><div className="panel"><h2>Request transport</h2><div className="form-grid"><label>Pickup location<input value={pickup} onChange={e=>setPickup(e.target.value)} /></label><label>Delivery location<input value={delivery} onChange={e=>setDelivery(e.target.value)} /></label><label>Machinery type<select><option>Tractor</option><option>Harvester</option><option>Rotavator</option></select></label><label>Preferred date<input type="date" defaultValue="2026-12-18" /></label></div><button className="button" onClick={() => alert("Demonstration transport request submitted.")}>Request transport</button></div><aside className="cost-summary"><p>Estimated transport cost</p><strong>{formatINR(cost)}</strong><small>For the selected route</small></aside></div></>;
}

function CostEstimator() {
  const [hours,setHours]=useState(6); const [price,setPrice]=useState(850); const [transport,setTransport]=useState(1200); const [operator,setOperator]=useState(900);
  const rental=hours*price; const total=rental+transport+operator;
  return <><PageHeader eyebrow="Transparent cost planning" title="Smart Cost Estimator" text="Calculate an itemised rental estimate" /><div className="estimator-grid"><div className="panel"><div className="form-grid"><label>Machinery type<select><option>Tractor</option><option>Harvester</option><option>Rotavator</option></select></label><label>Rental hours<input type="number" min="1" value={hours} onChange={e=>setHours(Number(e.target.value)||0)} /></label><label>Hourly rental price<input type="number" value={price} onChange={e=>setPrice(Number(e.target.value)||0)} /></label><label>Transport cost<input type="number" value={transport} onChange={e=>setTransport(Number(e.target.value)||0)} /></label><label>Operator charges<input type="number" value={operator} onChange={e=>setOperator(Number(e.target.value)||0)} /></label></div></div><aside className="cost-summary"><p>Itemised estimate</p><div><span>Rental</span><strong>{formatINR(rental)}</strong></div><div><span>Transport</span><strong>{formatINR(transport)}</strong></div><div><span>Operator</span><strong>{formatINR(operator)}</strong></div><hr/><div className="total-row"><span>Total</span><strong>{formatINR(total)}</strong></div></aside></div></>;
}

function NotificationsPage() { return <><PageHeader eyebrow="Updates" title="Notifications" text="Booking and rental updates" /><div className="notification-list">{notifications.map(n => <article className={`notification-row ${n.unread?"unread":""}`} key={n.id}><span className="notification-icon"><BellIcon /></span><div><h3>{n.title}</h3><p>{n.text}</p></div><time>{n.time}</time></article>)}</div></>; }
function BellIcon(){return <span>●</span>}

function Profile() {
  const [editing,setEditing]=useState(false); const [profile,setProfile]=useState({name:"Arun Kumar",email:"arun@example.com",phone:"+91 98765 43210",location:"Coimbatore, Tamil Nadu",farm:"Green Valley Farms"});
  return <><PageHeader eyebrow="Account settings" title="Farmer Profile" text="Manage your personal and farm details" action={editing?"Save profile":null} to="#" /><div className="profile-grid"><aside className="profile-card"><div className="large-avatar">AK</div><h2>{profile.name}</h2><p>Farmer account</p><StatusBadge status="Verified" /></aside><section className="panel profile-form"><div className="form-grid">{Object.entries(profile).map(([key,value]) => <label key={key}>{key==="farm"?"Farm name":key[0].toUpperCase()+key.slice(1)}<input value={value} disabled={!editing} onChange={e=>setProfile({...profile,[key]:e.target.value})} /></label>)}</div><button className="button" onClick={()=>setEditing(!editing)}>{editing?"Save changes":"Edit profile"}</button></section></div></>;
}

export default function FarmerPages() {
  const location = useLocation();
  const path = location.pathname;
  if (path.includes("/machinery/")) return <MachineryDetailsPage />;
  if (path.endsWith("/dashboard")) return <Dashboard />;
  if (path.endsWith("/machinery")) return <MachineryPage />;
  if (path.endsWith("/bookings")) return <BookingsPage />;
  if (path.endsWith("/recommendations")) return <Recommendations />;
  if (path.endsWith("/group-rentals")) return <GroupRentals />;
  if (path.endsWith("/operators")) return <Operators />;
  if (path.endsWith("/transport")) return <Transport />;
  if (path.endsWith("/cost-estimator")) return <CostEstimator />;
  if (path.endsWith("/notifications")) return <NotificationsPage />;
  if (path.endsWith("/profile")) return <Profile />;
  return <Dashboard />;
}
