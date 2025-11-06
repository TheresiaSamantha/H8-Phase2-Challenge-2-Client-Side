export default function AdminCategoryUpdate({ data }) {
  return (
    <>
      {/* Update Category */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="update-category-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">Update Category</h1>
        </div>
        <div className="row">
          <div className="col-12 col-md-6">
            <form>
              <div className="mb-3">
                <label htmlFor="product-name">
                  Name <span className="text-danger fw-bold">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="update-category-name"
                  placeholder="Enter product name"
                  autoComplete="off"
                  defaultValue={data}
                />
              </div>
              <div className="row mt-5 mb-3">
                <div className="col-6">
                  <a
                    className="btn btn-lg btn-light rounded-pill w-100 p-2"
                    // href=""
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
