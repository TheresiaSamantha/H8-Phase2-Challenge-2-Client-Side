import { useEffect, useState } from "react";
import { phase2Api } from "../helpers/http-client";
import { useNavigate } from "react-router";

export default function FormCuisine({ formType }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);
  const fetchData = async function () {
    try {
      const response = await phase2Api.get(`/category/`);
      setCategory(response.data);
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  };
  useEffect(() => {
    fetchData();
  }, [setCategory]);
  return (
    <section
      className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
      id="new-product-section"
    >
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="display-2">{formType}</h1>
      </div>
      <div className="row">
        <div className="col-12 col-md-6">
          <form id="product-form">
            <div className="mb-3">
              <label htmlFor="product-name">
                Name <span className="text-danger fw-bold">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="product-name"
                placeholder="Enter product name"
                autoComplete="off"
                // required=""
              />
            </div>
            <div className="mb-3">
              <label htmlFor="product-category">
                Category <span className="text-danger fw-bold">*</span>
              </label>
              <select
                id="product-category"
                className="form-select"
                defaultValue=""
                // required=""
              >
                <option value="" disabled hidden>
                  -- Pilih kategori --
                </option>
                {category.map((el, i) => {
                  return (
                    <option value={el.id} key={i + "ket"}>
                      {el.name}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="product-desc">
                Description
                <span className="text-danger fw-bold">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="product-desc"
                placeholder="Enter product description"
                autoComplete="off"
                // required=""
              />
            </div>
            <div className="mb-3">
              <label htmlFor="product-price">
                Price <span className="text-danger fw-bold">*</span>
              </label>
              <input
                type="number"
                min={0}
                className="form-control"
                id="product-price"
                placeholder="Enter product price"
                autoComplete="off"
                // required=""
              />
            </div>
            <div className="mb-3">
              <label htmlFor="product-image">Image</label>
              <input
                type="text"
                className="form-control"
                id="product-image"
                placeholder="Enter product image url"
                autoComplete="off"
              />
            </div>
            <div className="row mt-5 mb-3">
              <div className="col-6">
                <a
                  className="btn btn-lg btn-light rounded-pill w-100 p-2"
                  onClick={() => navigate("/cuisines")}
                >
                  Cancel
                </a>
              </div>
              <div className="col-6">
                <button
                  className="btn btn-lg btn-primary rounded-pill w-100 p-2"
                  type="submit"
                  // href=""
                >
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
