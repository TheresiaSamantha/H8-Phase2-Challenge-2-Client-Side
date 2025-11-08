import ButtonTable from "../components/ButtonCancel";
import Paging from "../components/Paging";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Alert from "../helpers/Alert";

import { phase2Api } from "../helpers/http-client";
import Preloader from "../components/Preloader";

export default function AdmineProduct() {
  const [cuisines, setCuisines] = useState([]);
  // const [dataPagin, setDataPagin] = useState();
  // const [author, setAuthor] = useState();

  const handleOnDelete = async (dataId) => {
    try {
      await phase2Api.delete("/cuisines/" + dataId);
      setCuisines(cuisines.filter((el) => el.id !== dataId));
    } catch (err) {
      Alert(err.response.data.message);
    }
  };

  const fetchData = async function () {
    try {
      const response = await phase2Api.get(`/cuisines/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      console.log(response, "<< r");
      setCuisines(response.data);
      // setDataPagin(() => {
      //   const data = response.data;
      //   delete data.data;
      //   return data;
      // });
    } catch (err) {
      console.log(err, "<<< err");
      Alert(err.response.data.message);
      // alert
    }
  };
  console.log(cuisines[0], "<== Data diluar");

  useEffect(() => {
    fetchData();
  }, []);

  if (!cuisines) {
    return <Preloader />;
  }
  return (
    <>
      {/* Product Section */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="product-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">Products</h1>
          <Link to={`/addCuisines`}>
            <button className="btn btn-primary rounded-pill" id="new-product">
              <span className="icon material-symbols-outlined">add</span>
              New Product
            </button>
          </Link>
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
                {cuisines.map((el, i) => {
                  return (
                    <tr key={el.name}>
                      <td scope="row">#{i + 1}</td>

                      <td className="fw-bold">
                        <Link to={`${el.id}`}>{el.name}</Link>
                      </td>

                      <td>
                        <Link to={`${el.id}`}>
                          <img src={el.imgUrl} className="img-fluid" />
                        </Link>
                      </td>
                      <td>{el.description}</td>
                      <td>{el.category}</td>
                      <td className="fw-bold">{el.price}</td>
                      <td>{el.email}</td>
                      <td>
                        <span className="d-flex">
                          <a
                            onClick={function () {
                              handleOnDelete(el.id);
                            }}
                            className="ms-3"
                          >
                            <span className="icon material-symbols-outlined text-danger">
                              delete
                            </span>
                          </a>
                          <a className="ms-3">
                            <span
                              onClick={() => {
                                console.log(el.id, "di button");
                              }}
                              className="material-symbols-outlined text-danger"
                            >
                              edit
                            </span>
                          </a>
                          <Link to={`${el.id}/imgCuisines`} className="ms-3">
                            <span className="icon material-symbols-outlined text-danger">
                              image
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
        <Paging />
      </section>
      {/* End Product Section */}
    </>
  );
}
