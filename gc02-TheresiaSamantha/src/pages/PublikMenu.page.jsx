import Paging from "../components/Paging";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { phase2Api } from "../helpers/http-client";
import CardMenu from "../components/CardMenu";
import Preloader from "../components/Preloader";

export default function PublikMenu() {
  // state for handling pagination, filter, search, and sort
  // const [search, setSearch] = useState("");
  // const [sort, setSort] = useState("ASC");
  const [page, setPage] = useState(1);
  // const [selectedGenre, setSelectedGenre] = useState("");

  // data diambil
  const [cuisines, setCuisines] = useState([]);
  const [category, setCategory] = useState([]);
  // const [meta, setMeta] = useState({
  //   page: 1,
  //   limit: 10,
  //   total: 195,
  //   totalPages: 20,
  //   hasNext: true,
  //   hasPrev: false,
  // });

  async function fetchData() {
    try {
      const response = await phase2Api.get(`/pub/cuisines/`);
      const getCategory = await phase2Api.get(`/category/`);
      console.log(response.data, "<< r");
      setCuisines(response.data.data);
      setCategory(getCategory.data);
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  }
  // console.log(dataPagin, "<<< Data Paging di menu publik");

  useEffect(() => {
    fetchData();
  }, [setCuisines]);

  console.log(cuisines, "data ditampilkan");
  if (!cuisines) {
    return <Preloader />;
  }
  return (
    <>
      {/* Menu */}
      <div className="col-12 col-lg-8 offset-lg-3 my-5">
        {/* Head Menu */}
        <form action="">
          {/* Search Menu */}
          <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Search" />
            <div className="input-group-append">
              <button className="btn btn-outline-secondary" type="button">
                Search
              </button>
            </div>
          </div>
          {/* End Search Menu */}
          {/* Filter Menu */}
          <select
            className="form-select"
            aria-label="Default select example"
            defaultValue=""
          >
            <option value="" disabled hidden>
              -- Pilih kategori untuk filter --
            </option>
            {category.map((el) => {
              return (
                <option value={el.id} key={el.id}>
                  {el.name}
                </option>
              );
            })}
          </select>
          {/* End Filter Menu */}
          <br />
          {/* Sort Menu */}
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

            {/* Paging*/}
            <Paging data={page} />
            {/* End Paging*/}
          </div>
        </div>
        {/* End List Menu */}
      </div>
      {/* End menu */}
    </>
  );
}
