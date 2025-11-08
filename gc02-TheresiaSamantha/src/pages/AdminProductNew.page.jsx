import FormCuisine from "../components/FormCuisine";
import { phase2Api } from "../helpers/http-client";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Alert from "../helpers/Alert";

export default function AdminProductNew() {
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);

  const [name, setName] = useState("Menu baru");
  const [description, setDescription] = useState("Isi menu");
  const [price, setPrice] = useState("50000");
  const [imgUrl, setimgUrl] = useState(
    "https://blog.inivie.com/wp-content/uploads/2025/05/BABI-GULING-1024x683.jpg"
  );
  const [CategoryId, setCategoryId] = useState("");
  const [AuthorId, setAuthorId] = useState("");

  const token = localStorage.getItem("access_token");

  const handleOnCreate = async (e) => {
    e.preventDefault();

    console.log(AuthorId, "<< mencoba akses token");

    try {
      await phase2Api.post(
        "/cuisines/",
        {
          name,
          description,
          price: Number(price),
          imgUrl,
          CategoryId,
          AuthorId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/cuisines");
    } catch (error) {
      console.log("🚀 ~ handleOnCreate ~ error:", error);
      Alert(error.response.data.message);
    }
  };

  const fetchData = async function () {
    try {
      const base64Payload = token.split(".")[1]; // ambil bagian tengah (payload)
      const payload = JSON.parse(atob(base64Payload));
      setAuthorId(payload.id);

      const response = await phase2Api.get(`/category/`);
      setCategory(response.data);
    } catch (err) {
      console.log(err, "<<< err");
      // alert
    }
  };
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setCategory, setAuthorId]);
  return (
    <section
      className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
      id="new-product-section"
    >
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="display-2">Add </h1>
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
                id="product-name"
                placeholder="Enter product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="product-category">
                Category <span className="text-danger fw-bold">*</span>
              </label>
              <select
                id="product-category"
                className="form-select"
                value={CategoryId}
                onChange={(e) => setCategoryId(e.target.value)}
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
                value={price}
                onChange={(e) => setPrice(e.target.value)}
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
                value={imgUrl}
                onChange={(e) => setimgUrl(e.target.value)}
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
