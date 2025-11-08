import { Link } from "react-router";
export default function Navbar() {
  return (
    <>
      <header
        className="navbar sticky-top bg-white flex-md-nowrap p-0 shadow"
        id="navbar"
      >
        <Link
          to={"/"}
          className="navbar-brand col-md-3 col-lg-2 me-0 px-3 fs-6"
        >
          <img
            src="Cozy_Dish_Logo.png"
            width={80}
            className="d-inline-block me-2"
            alt="Cozy_Dish"
          />
          Cozy Dish
        </Link>
        <div className="navbar-brand col-md-3 col-lg-2 me-0 px-3 fs-6">
          <Link to={"/pub/cuisines"}>Menu</Link>
        </div>

        <button
          className="navbar-toggler position-absolute d-md-none collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sidebar-menu"
          aria-controls="sidebar-menu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
      </header>
    </>
  );
}
