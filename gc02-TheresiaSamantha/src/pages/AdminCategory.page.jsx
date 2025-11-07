import ButtonTable from "../components/ButtonTable";
import { useEffect, useState } from "react";
import { phase2Api } from "../helpers/http-client";
import { Link } from "react-router";

export default function AdminCategory() {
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

  console.log(category, "<< data luar categori");

  return (
    <>
      {/* Category Section */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="category-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">Categories</h1>
          <Link to={`/newCategory`}>
            <button className="btn btn-primary rounded-pill" id="new-product">
              <span className="icon material-symbols-outlined">add</span>
              New Category
            </button>
          </Link>
        </div>
        <div className="row">
          <div className="col-12">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Name</th>
                  <th scope="col" width="50px" />
                </tr>
              </thead>
              <tbody id="table-category">
                {category.map((el, i) => {
                  return (
                    <tr key={el.name + i}>
                      <td scope="row">{i + 1}</td>
                      <td className="fw-bold">{el.name}</td>
                      <td>
                        <span className="d-flex">
                          <Link to={`/updateCategory/${i}`} className="ms-3">
                            <span className="material-symbols-outlined text-danger">
                              edit
                            </span>
                          </Link>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* End Category Section */}
    </>
  );
}
