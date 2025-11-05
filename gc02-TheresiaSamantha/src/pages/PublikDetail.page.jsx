export default function PublikDetail({ cuisines }) {
  return (
    <>
      {/* Detail */}
      <div className="col-12 col-lg-8 offset-lg-3 my-5">
        <div className="row">
          <div className="col-12 col-md-6 border-end p-5 text-left">
            <img
              src="https://theasiacollective.com/wp-content/uploads/2022/10/IMG_7886.jpg"
              width="350px"
              alt="sofa"
            />
          </div>
          <div className="col-12 col-md-6 p-5 text-left">
            <div className="form-signin m-auto">
              <h1 className="h3">{cuisines.name}</h1>
              <h6>Makanan Laut</h6>
              <br />
              <h4>Price Rp 45.000</h4>
              <p>Ikan laut segar dibakar dengan bumbu pedas manis khas Bali.</p>
            </div>
          </div>
        </div>
      </div>
      {/* End Detail */}
      <hr />
    </>
  );
}
