import { Link } from "react-router-dom";

function Brand({ light = false }) {
  return (
    <Link
      aria-label="FarmOrbit home"
      className={`brand${light ? " brand--light" : ""}`}
      to="/"
    >
      <span aria-hidden="true" className="brand__mark">
        <svg viewBox="0 0 42 42" fill="none">
          <path
            d="M21 5.5c-8.6 0-15.5 6.9-15.5 15.5S12.4 36.5 21 36.5 36.5 29.6 36.5 21"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M21 29V15m0 7c-5.3 0-8.6-2.7-9.5-7.5 5.2-.5 8.5 2 9.5 7.5Zm0-3c.4-5.5 3.8-8.8 9.5-9-.1 5.4-3.1 8.7-9.5 9Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33.5" cy="8.5" r="3" fill="currentColor" />
        </svg>
      </span>
      <span className="brand__name">
        Farm<span>Orbit</span>
      </span>
    </Link>
  );
}

export default Brand;
