import FormCuisine from "../components/FormCuisine";

export default function AdminProductNew({ sample }) {
  return (
    <>
      {/* New Product Section */}
      <section
        className="col-md-9 ms-sm-auto col-lg-10 px-md-4"
        id="new-product-section"
      >
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="display-2">New Cuisine / Update Cuisine</h1>
        </div>
        <FormCuisine sample={sample} />
      </section>
      {/* End New Product Section */}
    </>
  );
}
