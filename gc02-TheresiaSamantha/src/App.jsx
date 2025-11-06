import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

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
import AdminDetail from "./pages/AdminDetail.page";
import AdminProductImg from "./pages/AdminProductImg.page";
import AdminCategory from "./pages/AdminCategory.page";
import AdminCategoryNew from "./pages/AdminCategoryNew.page";
import AdminCategoryUpdate from "./pages/AdminCategoryUpdate.page";
import Register from "./pages/Register.page";

const phase2Api = axios.create({
  baseURL: "http://127.0.0.1:3000",
});

function App() {
  //sample
  const dataSample = {
    data: [
      {
        nameCuisine: "Tahu Isi",
        description: "Tahu goreng berisi sayuran segar dan rempah pilihan.",
        price: 12000,
        imgUrl:
          "https://img-global.cpcdn.com/recipes/43a80b6ba2efa0b6/640x640sq80/photo.webp",
        categoryCuisines: "Pembuka",
        email: "admin@mail.com",
        authorName: "admin",
      },
      {
        nameCuisine: "Sate Ayam",
        description: "Potongan daging ayam dibakar dengan bumbu kacang khas.",
        price: 25000,
        imgUrl: "https://assets.unileversolutions.com/v1/126151706.png",
        categoryCuisines: "Hidangan Utama",
        email: "admin@mail.com",
        authorName: "admin",
      },
      {
        nameCuisine: "Nasi Goreng Spesial",
        description: "Nasi goreng dengan telur, ayam, dan udang pilihan.",
        price: 28000,
        imgUrl:
          "https://assets.unileversolutions.com/recipes-v3/258055-default.jpg?im=AspectCrop=(720,459);Resize=(720,459)",
        categoryCuisines: "Hidangan Utama",
        email: "admin@mail.com",
        authorName: "admin",
      },
      {
        nameCuisine: "Kue Lapis",
        description:
          "Kue tradisional dengan lapisan warna-warni yang manis dan lembut.",
        price: 10000,
        imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
        categoryCuisines: "Penutup",
        email: "admin@mail.com",
        authorName: "admin",
      },
      {
        nameCuisine: "Gado-Gado",
        description: "Sayuran rebus dengan saus kacang gurih khas Indonesia.",
        price: 22000,
        imgUrl: "https://hypeabis.id/assets/content/202301081500550000004.jpg",
        categoryCuisines: "Vegan",
        email: "admin@mail.com",
        authorName: "admin",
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
        authorName: "admin",
      },
    ],
    totalPages: 3,
    currentPage: 1,
    totalData: 21,
    dataPerPage: 10,
  };
  const category = ["Pembuka", "Hidangan Utama", "Penutup", "Minuman"];

  const [cuisines, setCuisines] = useState(dataSample.data);

  async function fetchData() {
    try {
      const response = await phase2Api.get(`/pub/cuisines/`);
      console.log(response.data, "<< r");
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  }

  useEffect(() => {
    fetchData();
  }, [setCuisines]);
  return (
    <>
      <Preloader />
      <Navbar />
      {/* <Login /> */}
      <section className="container-fluid" id="all-home-section">
        <div className="row">
          {/* Home Public Section */}
          {/* <PublikHome /> */}
          {/* <PublikMenu data={cuisines} /> */}
          {/* <PublikDetail data={cuisines[0]} /> */}

          {/* End Home Public Section */}
        </div>
      </section>
      {/* Home Admin Side */}
      <section className="container-fluid" id="home-section">
        <div className="row">
          <SideBar />
          <AdminProduct data={cuisines} />
          <AdminDetail data={cuisines[5]} />
          <AdminProductNew sample={category} />
          <AdminProductImg />
          <AdminCategory data={category} />
          <AdminCategoryNew />
          <AdminCategoryUpdate data={category[0]} />
          <Register />
        </div>
      </section>
      {/* End Home Admin Side */}
    </>
  );
}

export default App;
