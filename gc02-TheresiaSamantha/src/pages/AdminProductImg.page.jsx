import ButtonCancel from "../components/ButtonCancel";
import { phase2Api } from "../helpers/http-client";
import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import Alert from "../helpers/Alert";

export default function AdminProductImg() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("access_token");
  const { id } = useParams();

  const fetchById = async () => {
    try {
      const { data } = await phase2Api.get(`/cuisines/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("🚀 ~ fetchById ~ data:", data.name);

      setName(data.name);
    } catch (err) {
      console.log("🚀 ~ fetchMovieById ~ err:", err);
      Alert(err.response.data.message);
    }
  };

  useEffect(() => {
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleOnUpload = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData();

      formData.append("image", file);
      formData.append("name", name);

      await phase2Api.patch(`/cuisines/${id}/cover-url`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("uploaded...");
      navigate("/cuisines");
    } catch (err) {
      console.log("🚀 ~ fetchImage ~ err:", err);
      Alert(err.response.data.message);
    }
  };
  return (
    <>
      {/* Update Section */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="img-product-section"
      >
        <div className="row">
          <div className="col-12 col-md-6">
            <div className="pt-3 pb-2 mb-3">
              <form onSubmit={handleOnUpload}>
                <h1 className="h3 mb-3 display-1">Update Image</h1>
                {/* <div class="mb-3"> */}
                <div className="input-group mb-3">
                  <input
                    type="file"
                    className="form-control pb-2"
                    id="inputGroupFile02"
                    autoComplete="off"
                    onChange={(e) => setFile(e.target.files[0])}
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
                      Update Image
                    </button>
                  </div>
                </div>
                {/* </div> */}
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* End Update Section */}
    </>
  );
}
