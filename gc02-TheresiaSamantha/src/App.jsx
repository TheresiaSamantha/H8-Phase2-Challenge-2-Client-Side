import { useEffect } from "react";
import axios from "axios";
import "./App.css";

import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Paging from "./components/Paging";

function App() {
  const cuisines = [
    {
      nameCuisine: "Tahu Isi",
      description: "Tahu goreng berisi sayuran segar dan rempah pilihan.",
      price: 12000,
      imgUrl:
        "https://img-global.cpcdn.com/recipes/43a80b6ba2efa0b6/640x640sq80/photo.webp",
      categoryCuisines: "Pembuka",
      email: "admin@mail.com",
    },
    {
      nameCuisine: "Sate Ayam",
      description: "Potongan daging ayam dibakar dengan bumbu kacang khas.",
      price: 25000,
      imgUrl: "https://assets.unileversolutions.com/v1/126151706.png",
      categoryCuisines: "Hidangan Utama",
      email: "admin@mail.com",
    },
    {
      nameCuisine: "Nasi Goreng Spesial",
      description: "Nasi goreng dengan telur, ayam, dan udang pilihan.",
      price: 28000,
      imgUrl:
        "https://assets.unileversolutions.com/recipes-v3/258055-default.jpg?im=AspectCrop=(720,459);Resize=(720,459)",
      categoryCuisines: "Hidangan Utama",
      email: "admin@mail.com",
    },
    {
      nameCuisine: "Kue Lapis",
      description:
        "Kue tradisional dengan lapisan warna-warni yang manis dan lembut.",
      price: 10000,
      imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
      categoryCuisines: "Penutup",
      email: "admin@mail.com",
    },
    {
      nameCuisine: "Gado-Gado",
      description: "Sayuran rebus dengan saus kacang gurih khas Indonesia.",
      price: 22000,
      imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
      categoryCuisines: "Vegan",
      email: "admin@mail.com",
    },
    {
      nameCuisine: "Ikan Bakar Jimbaran",
      description:
        "Ikan laut segar dibakar dengan bumbu pedas manis khas Bali.",
      price: 45000,
      imgUrl:
        "https://theasiacollective.com/wp-content/uploads/2022/10/IMG_7886.jpg",
      categoryCuisines: "Makanan Laut",
      email: "admin@mail.com",
    },
  ];

  async function fetchData() {
    try {
      // const searchText = "yo";
      const response = await axios.get(`http://127.0.0.1:3000/pub/cuisines/`);
      console.log(response.data.data, "<< r");
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      <Preloader />
      <Navbar />

      <section className="container" id="all-home-section">
        <div className="row">
          {/* Home Public Section */}
          {/* Header */}
          <header
            className="w3-display-container w3-content w3-wide"
            style={{ maxWidth: 1600, minWidth: 500 }}
            id="home"
          >
            <img
              src="https://www.w3schools.com/w3images/hamburger.jpg"
              alt="Hamburger Catering"
              width={1600}
              height={800}
            />
            <div className="w3-display-bottomleft w3-padding-large w3-opacity">
              <h1 className="w3-xxlarge">Cozy Dish</h1>
            </div>
          </header>
          {/* End Header */}
          {/* About us */}
          <div className="col-12 col-lg-8 offset-lg-3 my-5">
            <div className="row">
              <div className="col-12 col-md-6 border-end p-5 text-left">
                <img
                  src="https://www.w3schools.com/w3images/tablesetting2.jpg"
                  width="350px"
                  alt="sofa"
                />
              </div>
              <div className="col-12 col-md-6 p-5 text-left">
                <div className="form-signin m-auto">
                  <h1 className="h3 mb-3 display-1">About Cozy Dish</h1>
                  <h6>Welcome to Cozy Dish — where comfort meets flavor.</h6>
                  <p>
                    Kami percaya bahwa makanan yang lezat bukan hanya soal rasa,
                    tapi juga suasana. Di Cozy Dish, setiap hidangan kami dibuat
                    dengan bahan-bahan segar, resep penuh cinta, dan sentuhan
                    kehangatan rumah. Dari sajian klasik yang mengingatkan masa
                    kecil hingga kreasi modern yang menggugah selera, kami ingin
                    setiap kunjunganmu terasa seperti menikmati makan bersama
                    keluarga dan teman terdekat. Jadi, duduk santai, nikmati
                    aroma yang menenangkan, dan biarkan kami menyajikan
                    pengalaman kuliner yang cozy, penuh cita rasa, dan tak
                    terlupakan.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* End About us */}
          <hr />
          {/* End Home Public */}

          {/* Menu */}
          <div className="col-12 col-lg-8 offset-lg-3 my-5">
            {/* Search Menu */}
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search"
              />
              <div className="input-group-append">
                <button className="btn btn-outline-secondary" type="button">
                  Search
                </button>
              </div>
            </div>
            {/* End Search Menu */}
            {/* Filter dan sort Menu */}
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="inlineRadioOptions"
                id="inlineRadio1"
                defaultValue="option1"
              />
              <label className="form-check-label" htmlFor="inlineRadio1">
                filter
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="inlineRadioOptions"
                id="inlineRadio2"
                defaultValue="option2"
              />
              <label className="form-check-label" htmlFor="inlineRadio2">
                Sort Asc
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="inlineRadioOptions"
                id="inlineRadio2"
                defaultValue="option2"
              />
              <label className="form-check-label" htmlFor="inlineRadio2">
                Sort Desc
              </label>
            </div>
            {/* End Filter dan sort Menu */}
            <div className="row">
              {/* List Menu */}
              <div className="w3-col w3-padding-large">
                <h1 className="w3-center">Our Menu</h1>
                <br />
                <div className="row">
                  {cuisines.map((el) => {
                    return (
                      <div className="d-flex col-sm-6" key={el.nameCuisine}>
                        <div className="card">
                          <img
                            className="card-img-top"
                            src={el.imgUrl}
                            alt="Card image cap"
                          />
                          <div className="card-body">
                            <h5 className="card-title">{el.nameCuisine}</h5>
                            <p className="card-text">{el.description}</p>
                            <a href="#" className="btn btn-primary">
                              Detail
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Paging*/}
                <Paging />
                {/* End Paging*/}
              </div>
            </div>
            {/* End List Menu */}
          </div>
          {/* End menu */}
          {/* Detail */}
          <div className="col-12 col-lg-8 offset-lg-3 my-5">
            <div className="row">
              <div className="col-12 col-md-6 border-end p-5 text-left">
                <img
                  src="https://theasiacollective.com/wp-content/uploads/2022/10/IMG_7886.jpg"
                  width="350px"
                  alt="sofa"
                />
              </div>
              <div className="col-12 col-md-6 p-5 text-left">
                <div className="form-signin m-auto">
                  <h1 className="h3">{cuisines.name}</h1>
                  <h6>Makanan Laut</h6>
                  <br />
                  <h4>Price Rp 45.000</h4>
                  <p>
                    Ikan laut segar dibakar dengan bumbu pedas manis khas Bali.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* End Detail */}
          <hr />
          {/* Login Section */}
          <section className="container" id="login-section">
            <div className="row">
              <div className="col-12 text-center">
                <h1 className="mb-3 mt-5">Login Options</h1>
                <span>
                  Log in and autocomplete your order with your personal data, or
                  sign up to enjoy all the benefits of an Cozy Dish account.
                </span>
              </div>
              <div className="col-12 col-lg-8 offset-lg-2 my-5">
                <div className="row">
                  <div className="col-12 col-md-6 border-end p-5 text-left">
                    <img
                      src="https://theasiacollective.com/wp-content/uploads/2022/10/instasave-2-1.jpg"
                      width="350px"
                      alt="sofa"
                    />
                  </div>
                  <div className="col-12 col-md-6 p-5 text-left">
                    <div className="form-signin m-auto">
                      <form id="login-form">
                        <h1 className="h3 mb-3 display-1">
                          Log in to your account
                        </h1>
                        <span>
                          Log in on your profile to autocomplete your purchase
                          order with your personal data.
                        </span>
                        <div className="mb-3 mt-3">
                          <div className="d-flex justify-content-between">
                            <label htmlFor="login-email">Email</label>
                            <label className="text-danger text-end fw-bold">
                              *
                            </label>
                          </div>
                          <input
                            type="email"
                            className="form-control"
                            id="login-email"
                            placeholder="Enter email address ..."
                            autoComplete="off"
                            required=""
                          />
                        </div>
                        <div className="mb-4">
                          <div className="d-flex justify-content-between">
                            <label htmlFor="login-password">Password</label>
                            <label className="text-danger text-end fw-bold">
                              *
                            </label>
                          </div>
                          <input
                            type="password"
                            className="form-control"
                            id="login-password"
                            placeholder="Enter your password ..."
                            autoComplete="off"
                            required=""
                          />
                        </div>
                        <div className="checkbox mb-3">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              defaultValue=""
                              id="login-remember"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="login-remember"
                            >
                              Remember me
                            </label>
                          </div>
                        </div>
                        <button
                          className="btn btn-lg btn-primary rounded-pill w-100 p-2"
                          type="submit"
                        >
                          Log In
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* End Login Section */}
          {/* End Home Public Section */}

          {/* Home Admin Side */}
          <section className="container-fluid" id="home-admin-section">
            <div className="row">
              {/* Sidebar */}
              <nav
                className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse"
                id="sidebar-menu"
              >
                <div className="position-sticky pt-3">
                  <ul className="nav flex-column">
                    <li className="nav-item">
                      <a className="nav-link" href="" id="nav-product">
                        <span className="icon material-symbols-outlined me-2">
                          shopping_bag
                        </span>
                        Products
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="" id="nav-category">
                        <span className="icon material-symbols-outlined me-2">
                          category
                        </span>
                        Categories
                      </a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="" id="nav-category">
                        <span className="icon material-symbols-outlined me-2">
                          account_circle
                        </span>
                        Add User
                      </a>
                    </li>
                  </ul>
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
                    <li className="nav-item">
                      <a className="nav-link" href="" id="nav-logout">
                        <span className="icon material-symbols-outlined me-2">
                          logout
                        </span>
                        Logout
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
              {/* End Sidebar */}
              {/* Product Section */}
              <section
                className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
                id="product-section"
              >
                <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                  <h1 className="display-2">Products</h1>
                  <button
                    className="btn btn-primary rounded-pill"
                    id="new-product"
                  >
                    <span className="icon material-symbols-outlined">add</span>
                    New Product
                  </button>
                </div>
                <div className="row">
                  <div className="col-12 table-responsive">
                    <table className="table align-middle">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Name</th>
                          <th scope="col" width="180px">
                            Image
                          </th>
                          <th scope="col" width="250px">
                            Description
                          </th>
                          <th scope="col">Categories</th>
                          <th scope="col">Price</th>
                          <th scope="col">Author</th>
                          <th scope="col" width="50px" />
                        </tr>
                      </thead>
                      <tbody id="table-product">
                        <tr>
                          <td scope="row">#1</td>
                          <td className="fw-bold">Tahu Isi</td>
                          <td>
                            <img
                              src="https://img-global.cpcdn.com/recipes/43a80b6ba2efa0b6/640x640sq80/photo.webp"
                              className="img-fluid"
                            />
                          </td>
                          <td>
                            Tahu goreng berisi sayuran segar dan rempah pilihan.
                          </td>
                          <td>Pembuka</td>
                          <td className="fw-bold">Rp12.000</td>
                          <td>admin@mail.com</td>
                          <td>
                            <span className="d-flex">
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  delete
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  edit
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  image
                                </span>
                              </a>
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td scope="row">#2</td>
                          <td className="fw-bold">Sate Ayam</td>
                          <td>
                            <img
                              src="https://assets.unileversolutions.com/v1/126151706.png"
                              className="img-fluid"
                            />
                          </td>
                          <td>
                            Potongan daging ayam dibakar dengan bumbu kacang
                            khas.
                          </td>
                          <td>Hidangan Utama</td>
                          <td className="fw-bold">Rp25.000</td>
                          <td>admin@mail.com</td>
                          <td>
                            <span className="d-flex">
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  delete
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  edit
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  image
                                </span>
                              </a>
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td scope="row">#3</td>
                          <td className="fw-bold">Nasi Goreng Spesial</td>
                          <td>
                            <img
                              src="https://assets.unileversolutions.com/recipes-v3/258055-default.jpg?im=AspectCrop=(720,459);Resize=(720,459)"
                              className="img-fluid"
                            />
                          </td>
                          <td>
                            Nasi goreng dengan telur, ayam, dan udang pilihan.
                          </td>
                          <td>Hidangan Utama</td>
                          <td className="fw-bold">Rp28.000</td>
                          <td>admin@mail.com</td>
                          <td>
                            <span className="d-flex">
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  delete
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  edit
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  image
                                </span>
                              </a>
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td scope="row">#4</td>
                          <td className="fw-bold">Kue Lapis</td>
                          <td>
                            <img
                              src="https://hypeabis.id/assets/content/202301081500550000004.jpg"
                              className="img-fluid"
                            />
                          </td>
                          <td>
                            Kue tradisional dengan lapisan warna-warni yang
                            manis dan lembut.
                          </td>
                          <td>Penutup</td>
                          <td className="fw-bold">Rp10. 000</td>
                          <td>admin@mail.com</td>
                          <td>
                            <span className="d-flex">
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  delete
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  edit
                                </span>
                              </a>
                              <a href="" className="ms-3">
                                <span className="icon material-symbols-outlined text-danger">
                                  image
                                </span>
                              </a>
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* Paging*/}
                <div>
                  <ul className="pagination">
                    <li className="page-item">
                      <a className="page-link" href="#" aria-label="Previous">
                        <span aria-hidden="true">«</span>
                        <span className="sr-only">Previous</span>
                      </a>
                    </li>
                    <li className="page-item">
                      <a className="page-link" href="#">
                        1
                      </a>
                    </li>
                    <li className="page-item">
                      <a className="page-link" href="#">
                        2
                      </a>
                    </li>
                    <li className="page-item">
                      <a className="page-link" href="#">
                        3
                      </a>
                    </li>
                    <li className="page-item">
                      <a className="page-link" href="#" aria-label="Next">
                        <span aria-hidden="true">»</span>
                        <span className="sr-only">Next</span>
                      </a>
                    </li>
                  </ul>
                </div>
                {/* End Paging*/}
              </section>
              {/* End Product Section */}
              {/* Detail */}
              <div className="col-12 col-lg-8 offset-lg-2 my-5">
                <div className="row">
                  <div className="col-12 col-md-6 border-end p-5 text-left">
                    <img
                      src="https://theasiacollective.com/wp-content/uploads/2022/10/IMG_7886.jpg"
                      width="350px"
                      alt="sofa"
                    />
                  </div>
                  <div className="col-12 col-md-6 p-5 text-left">
                    <div className="form-signin m-auto">
                      <h1 className="h3">Ikan Bakar Jimbaran</h1>
                      <h5>Makanan Laut</h5>
                      <h6>by admin</h6>
                      <br />
                      <h4>Price Rp 45.000</h4>
                      <p>
                        Ikan laut segar dibakar dengan bumbu pedas manis khas
                        Bali.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Detail */}
            </div>
          </section>

          {/* End Home Admin Side */}
        </div>
      </section>
      {/* End Home Section */}
    </>
  );
}

export default App;
