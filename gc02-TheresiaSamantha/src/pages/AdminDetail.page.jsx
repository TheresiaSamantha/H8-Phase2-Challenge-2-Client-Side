export default function AdminDetail({ data }) {
  return (
    <>
      {/* Detail */}
      <div className="col-12 col-lg-8 offset-lg-2 my-5">
        <div className="row">
          <div className="col-12 col-md-6 border-end p-5 text-left">
            <img src={data.imgUrl} width="350px" alt="sofa" />
          </div>
          <div className="col-12 col-md-6 p-5 text-left">
            <div className="form-signin m-auto">
              <h1 className="h3">{data.nameCuisine}</h1>
              <h5>{data.categoryCuisines}</h5>
              <h6>by {data.authorName}</h6>
              <br />
              <h4>Price Rp {data.price}</h4>
              <p>{data.description}</p>
            </div>
          </div>
        </div>
      </div>
      {/* End Detail */}
    </>
  );
}
