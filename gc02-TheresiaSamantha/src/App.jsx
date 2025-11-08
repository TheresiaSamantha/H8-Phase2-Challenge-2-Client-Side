// import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router";

import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Paging from "./components/Paging";
import SideBar from "./components/Sidebar";

// Publik
import PublikHome from "./pages/PublikHome.page";
import PublikMenu from "./pages/PublikMenu.page";
import PublikDetail from "./pages/PublikDetail.page";
import Login from "./pages/Login.page";

// Admin
import AdminProduct from "./pages/AdminProduct.page";
import AdminProductNew from "./pages/AdminProductNew.page";
import AdminProductUpdate from "./pages/AdminProductUpdate.page";
import AdminDetail from "./pages/AdminDetail.page";
import AdminProductImg from "./pages/AdminProductImg.page";
import AdminCategory from "./pages/AdminCategory.page";
import AdminCategoryNew from "./pages/AdminCategoryNew.page";
import Register from "./pages/Register.page";

function LayoutBefore() {
  return (
    <>
      <Preloader />
      <Navbar />
      <SideBar />
      <section className="container-fluid" id="all-home-section">
        <div className="row">
          <Outlet />
        </div>
      </section>
    </>
  );
}
function Layout() {
  const access_token = localStorage.getItem("access_token");

  if (!access_token) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Preloader />
      <Navbar />
      <section className="container-fluid" id="all-home-section">
        <div className="row">
          <SideBar />
          <Outlet />
        </div>
      </section>
    </>
  );
}

function App() {
  //sample
  // const dataSample = {
  //   data: [
  //     {
  //       name: "Tahu Isi",
  //       description: "Tahu goreng berisi sayuran segar dan rempah pilihan.",
  //       price: 12000,
  //       imgUrl:
  //         "https://img-global.cpcdn.com/recipes/43a80b6ba2efa0b6/640x640sq80/photo.webp",
  //       category: "Pembuka",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //     {
  //       name: "Sate Ayam",
  //       description: "Potongan daging ayam dibakar dengan bumbu kacang khas.",
  //       price: 25000,
  //       imgUrl: "https://assets.unileversolutions.com/v1/126151706.png",
  //       category: "Hidangan Utama",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //     {
  //       name: "Nasi Goreng Spesial",
  //       description: "Nasi goreng dengan telur, ayam, dan udang pilihan.",
  //       price: 28000,
  //       imgUrl:
  //         "https://assets.unileversolutions.com/recipes-v3/258055-default.jpg?im=AspectCrop=(720,459);Resize=(720,459)",
  //       category: "Hidangan Utama",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //     {
  //       name: "Kue Lapis",
  //       description:
  //         "Kue tradisional dengan lapisan warna-warni yang manis dan lembut.",
  //       price: 10000,
  //       imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
  //       category: "Penutup",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //     {
  //       name: "Gado-Gado",
  //       description: "Sayuran rebus dengan saus kacang gurih khas Indonesia.",
  //       price: 22000,
  //       imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
  //       category: "Vegan",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //     {
  //       name: "Ikan Bakar Jimbaran",
  //       description:
  //         "Ikan laut segar dibakar dengan bumbu pedas manis khas Bali.",
  //       price: 45000,
  //       imgUrl:
  //         "https://theasiacollective.com/wp-content/uploads/2022/10/IMG_7886.jpg",
  //       category: "Makanan Laut",
  //       email: "admin@mail.com",
  //       authorName: "admin",
  //     },
  //   ],

  //   totalPages: 3,
  //   currentPage: 1,
  //   totalData: 21,
  //   dataPerPage: 10,
  // };
  // const category = ["Pembuka", "Hidangan Utama", "Penutup", "Minuman"];

  // const [cuisines, setCuisines] = useState(dataSample.data);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="/" element={<LayoutBefore />}>
          {/* Home Public Section */}
          <Route path="" element={<PublikHome />} />
          <Route path="pub/cuisines" element={<PublikMenu />} />
          <Route path="pub/cuisines/:id" element={<PublikDetail />} />
          {/* End Home Public Section */}
        </Route>
        <Route path="/" element={<Layout />}>
          {/* Home Admin Side */}
          <Route path="cuisines" element={<AdminProduct />} />
          <Route path="addCuisines" element={<AdminProductNew />} />
          <Route path="cuisines/:id/detail" element={<AdminDetail />} />
          <Route path="cuisines/:id/update" element={<AdminProductUpdate />} />
          <Route
            path="cuisines/:id/imgCuisines"
            element={<AdminProductImg />}
          />
          <Route path="category" element={<AdminCategory />} />
          <Route path="newCategory" element={<AdminCategoryNew />} />
          <Route path="add-user" element={<Register />} />
          {/* End Home Admin Side */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
