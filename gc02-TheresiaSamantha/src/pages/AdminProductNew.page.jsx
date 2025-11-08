import FormCuisine from "../components/FormCuisine";
// import { phase2Api } from "../helpers/http-client";
// import { useNavigate } from "react-router";
// import { useEffect, useState } from "react";

export default function AdminProductNew() {
  return (
    <section
      className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
      id="new-product-section"
    >
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="display-2">Add Cuisines</h1>
      </div>
      <FormCuisine formType="add" />
    </section>
  );
}
