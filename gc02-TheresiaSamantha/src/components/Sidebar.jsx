import { Link } from "react-router";
import { useNavigate } from "react-router";

export default function SideBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  function List() {
    const access_token = localStorage.getItem("access_token");

    if (!access_token) {
      return (
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link className="nav-link" to="/pub/cuisines/">
              <span className="icon material-symbols-outlined me-2">
                shopping_bag
              </span>
              Menu
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/pub/cuisines/">
              <span className="icon material-symbols-outlined me-2">
                shopping_bag
              </span>
              Menu
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/login/">
              <span className="icon material-symbols-outlined me-2">
                account_circle
              </span>
              Log in
            </Link>
          </li>
        </ul>
      );
    }
    return (
      <>
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link className="nav-link" to="/cuisines/">
              <span className="icon material-symbols-outlined me-2">
                shopping_bag
              </span>
              Products
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/cuisines/">
              <span className="icon material-symbols-outlined me-2">
                shopping_bag
              </span>
              Products
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/category/">
              <span className="icon material-symbols-outlined me-2">
                category
              </span>
              Categories
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/add-user/">
              <span className="icon material-symbols-outlined me-2">
                account_circle
              </span>
              Add User
            </Link>
          </li>
        </ul>
        <div className="position-sticky pt-5">
          <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted text-uppercase">
            <span>Account</span>
          </h6>
          <ul className="nav flex-column mb-2">
            <li className="nav-item">
              <a className="nav-link">
                <span className="icon material-symbols-outlined me-2">
                  person
                </span>
                Hej, <span id="username">Hacktiv8!</span>
              </a>
            </li>
            <li className="nav-item" onClick={handleLogout}>
              <a className="nav-link">
                <span className="icon material-symbols-outlined me-2">
                  logout
                </span>
                Logout
              </a>
            </li>
          </ul>
        </div>
      </>
    );
  }
  return (
    <>
      {/* Sidebar */}
      <nav
        className="col-md-3 pt-5 col-lg-2 d-md-block bg-light sidebar collapse"
        id="sidebar-menu"
      >
        <List />
      </nav>
      {/* End Sidebar */}
    </>
  );
}
