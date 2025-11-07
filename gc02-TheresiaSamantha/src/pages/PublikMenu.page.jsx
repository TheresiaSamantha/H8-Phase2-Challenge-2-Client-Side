import Paging from "../components/Paging";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { phase2Api } from "../helpers/http-client";

export default function PublikMenu() {
  const [cuisines, setCuisines] = useState([]);
  const [category, setCategory] = useState([]);
  const [dataPagin, setDataPagin] = useState();

  async function fetchData() {
    try {
      const response = await phase2Api.get(`/pub/cuisines/`);
      const getCategory = await phase2Api.get(`/category/`);
      console.log(response.data, "<< r");
      setCuisines(response.data.data);
      setCategory(getCategory.data);
      setDataPagin(() => {
        const data = response.data;
        delete data.data;
        return data;
      });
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
                return (
                  <div className="d-flex col-sm-6" key={el.name}>
                    <div className="card" style={{ width: "30rem" }}>
                      <img
                        className="card-img-top"
                        src={el.imgUrl}
                        alt="Card image cap"
                        style={{
                          height: "12rem",
                          objectFit: "cover",
                        }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{el.name}</h5>
                        <p className="card-text">{el.description}</p>
                        <Link to={`${el.id}`} className="btn btn-primary">
                          Detail
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Paging*/}
            <Paging data={dataPagin} />
            {/* End Paging*/}
          </div>
        </div>
        {/* End List Menu */}
      </div>
      {/* End menu */}
    </>
  );
}
