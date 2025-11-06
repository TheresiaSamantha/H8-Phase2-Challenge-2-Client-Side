import Paging from "../components/Paging";
import { useEffect, useState } from "react";

import { phase2Api } from "../helpers/http-client";

export default function PublikMenu() {
  const [cuisines, setCuisines] = useState([]);
  async function fetchData() {
    try {
      const response = await phase2Api.get(`/pub/cuisines/`);
      console.log(response.data, "<< r");
      setCuisines(response.data.data);
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  }
  console.log(cuisines, "<=== data diambil");

  useEffect(() => {
    fetchData();
  }, [setCuisines]);
  return (
    <>
      {/* Menu */}
      <div className="col-12 col-lg-8 offset-lg-3 my-5">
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
                  <div className="d-flex col-sm-6" key={el.name}>
                    <div className="card">
                      <img
                        className="card-img-top"
                        src={el.imgUrl}
                        alt="Card image cap"
                      />
                      <div className="card-body">
                        <h5 className="card-title">{el.name}</h5>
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
    </>
  );
}
