import Paging from "../components/Paging";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Alert from "../helpers/Alert";

import { phase2Api } from "../helpers/http-client";
import CardMenu from "../components/CardMenu";
import Preloader from "../components/Preloader";

export default function PublikMenu() {
  // state for handling pagination, filter, search, and sort
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("ASC");
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");

  // data diambil
  const [cuisines, setCuisines] = useState([]);
  const [category, setCategory] = useState([]);
  const [meta, setMeta] = useState({
    currentPage: 1,
    totalPages: 3,
    totalData: 24,
    dataPerPage: 10,
    hasNext: true,
    hasPrev: false,
  });

  //setting
  const fetchCuisines = async () => {
    try {
      const { data } = await phase2Api.get("/pub/cuisines/", {
        params: {
          search: search || undefined,
          filter: selectedCategory || undefined,
          // sort,
          "page[number]": page,
        },
      });
      setCuisines(data.data);
      delete data.data;
      console.log("🚀 ~ fetchCuisines ~ data:", page);
      setMeta(data);
    } catch (err) {
      console.log("🚀 ~ fetchCuisines ~ err:", err);
      Alert(err.response.data.message);
    }
  };

  async function fetchData() {
    try {
      // const response = await phase2Api.get(`/pub/cuisines/`);
      const getCategory = await phase2Api.get(`/category/`);
      // console.log(response.data, "<< r");
      // setCuisines(response.data.data);
      setCategory(getCategory.data);
    } catch (err) {
      console.log("🚀 ~ fetchData ~ err:", err);
      Alert(err.response.data.message || "Gagal memuat kategori");
    }
  }
  // console.log(dataPagin, "<<< Data Paging di menu publik");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchCuisines();
  }, [search, sort, page, selectedCategory]);

  if (!cuisines) {
    return <Preloader />;
  }
  return (
    <>
      {/* Menu */}
      <div className="col-12 col-lg-8 offset-lg-3 my-5">
        {/* Head Menu */}
        <form className="row">
          {/* Search Menu */}
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="input-group-append">
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => fetchCuisines()}
              >
                Search
              </button>
            </div>
          </div>
          {/* End Search Menu */}
          {/* Filter Menu */}
          <div className="col-6">
            <select
              className="form-select "
              aria-label="Default select example"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
              }}
            >
              <option value="">-- Pilih kategori untuk filter --</option>

              {category.map((el) => (
                <option value={el.id} key={el.id}>
                  {el.name}
                </option>
              ))}
            </select>
          </div>
          {/* End Filter Menu */}
          <br />
          {/* Sort Menu */}
          <div className="col-6">
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
              }}
              className="form-select"
              aria-label="Default select example"
            >
              <option value="DESC">Highest Rating</option>
              <option value="ASC">Lowest Rating</option>
            </select>
          </div>
          {/* End Sort Menu */}
        </form>
        {/* End Head Menu */}
        <div className="row">
          {/* List Menu */}
          <div className="w3-col w3-padding-large">
            <h1 className="w3-center">Our Menu</h1>
            <br />
            <div className="row">
              {cuisines.map((el) => {
                return <CardMenu data={el} />;
              })}
            </div>

            {/* pagination */}
            <nav
              aria-label="Page navigation example"
              className="py-3 m-auto d-flex justify-content-center"
            >
              <ul className="pagination">
                {Array.from({ length: meta.totalPages })
                  // we filter just only 5 pages
                  .slice(0, 5)
                  .map((_, i) => (
                    <li
                      key={i}
                      className={`page-item ${i + 1 === page ? "active" : ""}`}
                    >
                      <Link
                        to={`/pub/cuisines?page[number]=${i + 1}`} // ✅ tampilkan URL seperti di server
                        className="page-link"
                        onClick={(e) => {
                          e.preventDefault(); // supaya tidak reload
                          setPage(i + 1); // ganti halaman
                        }}
                      >
                        {i + 1}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
            {/* End Paging*/}
          </div>
        </div>
        {/* End List Menu */}
      </div>
      {/* End menu */}
    </>
  );
}
