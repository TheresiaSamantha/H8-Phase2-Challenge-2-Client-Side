// import { phase2Api } from "../helpers/http-client";
// import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

// Masih banyak perbaikan
export default function ButtonCancel() {
  const navigate = useNavigate();
  return (
    <div className="col-6">
      <a
        className="btn btn-lg btn-light rounded-pill w-100 p-2"
        onClick={() => navigate("/cuisines")}
      >
        Cancel
      </a>
    </div>
  );
}
