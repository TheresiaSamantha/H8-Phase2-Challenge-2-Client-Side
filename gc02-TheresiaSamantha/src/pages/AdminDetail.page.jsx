import { useParams } from "react-router";
import { phase2Api } from "../helpers/http-client";
import { useEffect, useState } from "react";
import Alert from "../helpers/Alert";
import { useNavigate } from "react-router";

export default function AdminDetail() {
  const { id } = useParams();
  let [cuisines, setCuisines] = useState();
  const [category, setCategory] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchById = async () => {
      try {
        const { data } = await phase2Api.get(`/cuisines/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });
        const dataCat = await phase2Api.get(`/category`);
        let test = dataCat.data.find((el) => {
          return (el.id = id);
        });
        console.log(test, "<== Dari dalam");

        setCuisines(data);
        setCategory(test.name);
      } catch (err) {
        console.log("🚀 ~ fetchMovieById ~ err:", err);
        Alert(err.response.data.message);
        if (err.response.data.message === "Invalid token") {
          navigate("/login");
        }
      }
    };
    fetchById();
  }, [id, navigate]);
  console.log(cuisines, "<== Dari luar");
  if (!cuisines) {
    return <div>Loading...</div>;
  }
  return (
    <>
      {/* Detail */}
      <div className="col-12 col-lg-8 offset-lg-2 my-5">
        <div className="row">
          <div className="col-12 col-md-6 border-end p-5 text-left">
            <img src={cuisines.imgUrl} width="350px" alt="sofa" />
          </div>
          <div className="col-12 col-md-6 p-5 text-left">
            <div className="form-signin m-auto">
              <h1 className="h3">{cuisines.name}</h1>
              <h5>{category}</h5>
              <h6>by {cuisines.User.userName}</h6>
              <br />
              <h4>Price Rp {cuisines.price}</h4>
              <p>{cuisines.description}</p>
            </div>
          </div>
        </div>
      </div>
      {/* End Detail */}
    </>
  );
}
