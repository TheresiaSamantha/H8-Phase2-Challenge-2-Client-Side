// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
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
  return (
    <>
      <Preloader />
      <Navbar />
      {/* Home Public Section */}
      <section className="container" id="home-section">
        <div className="row">
          {/* Home Public */}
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
                      <>
                        <div class="d-flex col-sm-6">
                          <div class="card">
                            <img
                              class="card-img-top"
                              src={el.imgUrl}
                              alt="Card image cap"
                            />
                            <div class="card-body">
                              <h5 class="card-title" key={el.nameCuisine}>
                                {el.nameCuisine}
                              </h5>
                              <p class="card-text" key={el.description}>
                                {el.description}
                              </p>
                              <a href="#" class="btn btn-primary">
                                Detail
                              </a>
                            </div>
                          </div>
                        </div>
                        {/* <h4 key={el.nameCuisine}>{el.nameCuisine}</h4>
                        <p className="w3-text-grey" key={el.description}>
                          {el.description}
                        </p>
                        <br /> */}
                      </>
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
          <section className="container-fluid" id="home-section">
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
