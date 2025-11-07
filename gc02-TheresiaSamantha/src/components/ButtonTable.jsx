import { Link } from "react-router";
// import { phase2Api } from "../helpers/http-client";
// import { useEffect, useState } from "react";

// Masih banyak perbaikan
export default function ButtonTable({ data, fungsi }) {
  // const [dataList, setDataList] = useState();
  const handleOnDeleteMovie = async (dataId) => {
    console.log(dataId, "<< Sudah difunsisi");
    fungsi();
  };
  return (
    <span className="d-flex">
      <a
        onClick={function () {
          handleOnDeleteMovie(data.id);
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
            console.log(data.id, "di button");
          }}
          className="material-symbols-outlined text-danger"
        >
          edit
        </span>
      </a>
      <Link to={`${data.id}`} className="ms-3">
        <span className="icon material-symbols-outlined text-danger">
          image
        </span>
      </Link>
    </span>
  );
}
