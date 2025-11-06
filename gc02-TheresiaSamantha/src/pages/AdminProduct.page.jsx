export default function AdmineProduct({ data }) {
  return (
    <>
      {/* Product Section */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="product-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">Products</h1>
          <button className="btn btn-primary rounded-pill" id="new-product">
            <span className="icon material-symbols-outlined">add</span>
            New Product
          </button>
        </div>
        <div className="row">
          <div className="col-12 table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Name</th>
                  <th scope="col" width="180px">
                    Image
                  </th>
                  <th scope="col" width="250px">
                    Description
                  </th>
                  <th scope="col">Categories</th>
                  <th scope="col">Price</th>
                  <th scope="col">Author</th>
                  <th scope="col" width="50px" />
                </tr>
              </thead>
              <tbody id="table-product">
                {data.map((el, i) => {
                  return (
                    <tr key={el.nameCuisine}>
                      <td scope="row">#{i}</td>
                      <td className="fw-bold">{el.nameCuisine}</td>
                      <td>
                        <img src={el.imgUrl} className="img-fluid" />
                      </td>
                      <td>{el.description}</td>
                      <td>{el.categoryCuisines}</td>
                      <td className="fw-bold">{el.price}</td>
                      <td>{el.email}</td>
                      <td>
                        <span className="d-flex">
                          <a href="" className="ms-3">
                            <span className="icon material-symbols-outlined text-danger">
                              delete
                            </span>
                          </a>
                          <a href="" className="ms-3">
                            <span className="icon material-symbols-outlined text-danger">
                              edit
                            </span>
                          </a>
                          <a href="" className="ms-3">
                            <span className="icon material-symbols-outlined text-danger">
                              image
                            </span>
                          </a>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        {/* Paging*/}
        <div>
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" href="#" aria-label="Previous">
                <span aria-hidden="true">«</span>
                <span className="sr-only">Previous</span>
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                3
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#" aria-label="Next">
                <span aria-hidden="true">»</span>
                <span className="sr-only">Next</span>
              </a>
            </li>
          </ul>
        </div>
        {/* End Paging*/}
      </section>
      {/* End Product Section */}
    </>
  );
}
