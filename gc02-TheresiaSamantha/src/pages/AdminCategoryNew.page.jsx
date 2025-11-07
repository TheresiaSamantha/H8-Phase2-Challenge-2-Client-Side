import { useState } from "react";
import { phase2Api } from "../helpers/http-client";
// import PropTypes from "prop-types";
import { useNavigate } from "react-router";
import Alert from "../helpers/Alert";

export default function AdminCategoryNew() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleOnCreate = async (e) => {
    e.preventDefault();

    try {
      // POST /movies
      await phase2Api.post("category", {
        name,
      });

      navigate("/category");
    } catch (error) {
      console.log("🚀 ~ handleOnCreate ~ error:", error);
      Alert(error.response.data.message);
    }
  };
  return (
    <>
      {/* Update Category */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="new-category-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">New Category</h1>
        </div>
        <div className="row">
          <div className="col-12 col-md-6">
            <form onSubmit={handleOnCreate}>
              <div className="mb-3">
                <label htmlFor="product-name">
                  Name <span className="text-danger fw-bold">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  // required=""
                />
              </div>
              <div className="row mt-5 mb-3">
                <div className="col-6">
                  <a
                    className="btn btn-lg btn-light rounded-pill w-100 p-2"
                    onClick={() => navigate("/category")}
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
      {/* End Update Category */}
    </>
  );
}
