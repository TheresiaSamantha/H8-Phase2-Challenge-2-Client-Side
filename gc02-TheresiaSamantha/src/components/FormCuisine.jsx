import { useEffect, useState } from "react";
import { phase2Api } from "../helpers/http-client";
import { useNavigate, useParams } from "react-router";
import Alert from "../helpers/Alert";

import ButtonCancel from "../components/ButtonCancel";

export default function FormCuisine({ formType }) {
  console.log("🚀 ~ FormCuisine ~ formType:", formType);
  const navigate = useNavigate();
  const { id } = useParams();

  // cari kategor
  const [category, setCategory] = useState([]);

  // inputan data
  const [name, setName] = useState("Menu baru");
  const [description, setDescription] = useState("Isi menu");
  const [price, setPrice] = useState("50000");
  const [imgUrl, setimgUrl] = useState(
    "https://blog.inivie.com/wp-content/uploads/2025/05/BABI-GULING-1024x683.jpg"
  );
  const [CategoryId, setCategoryId] = useState("");
  const [AuthorId, setAuthorId] = useState("");

  //token akses
  const token = localStorage.getItem("access_token");

  //Create
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(AuthorId, "<< mencoba akses token");

    try {
      if (formType === "add") {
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
      } else if (formType === "update") {
        console.log("melakukan update");
        await phase2Api.put(
          `/cuisines/${id}`,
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
      }

      navigate("/cuisines");
    } catch (error) {
      console.log("🚀 ~ handleOnCreate ~ error:", error);
      Alert(error.response.data.message);
    }
  };

  // categori

  const fetchData = async function () {
    try {
      const base64Payload = token.split(".")[1]; // ambil bagian tengah (payload)
      const payload = JSON.parse(atob(base64Payload));
      setAuthorId(payload.id);

      const response = await phase2Api.get(`/category/`);
      let update;
      if (id) {
        update = await phase2Api.get(`/pub/cuisines/${id}`);
        update = update.data;
        console.log("🚀 ~ fetchData ~ update:", update);
        setName(update.name);
        setPrice(update.price);
        setCategoryId(update.CategoryId);
        setDescription(update.description);
        setimgUrl(update.imgUrl);
      }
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
    <div className="row">
      <div className="col-12 col-md-6">
        <form onSubmit={handleSubmit}>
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
            <ButtonCancel />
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
  );
}
