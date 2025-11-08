import { Link } from "react-router";
export default function CardMenu({ data }) {
  // console.log(data, "<== data di card data");

  return (
    <div className="d-flex col-sm-6 pt-4" key={data.name}>
      <div className="card" style={{ width: "30rem" }}>
        <img
          className="card-img-top"
          src={data.imgUrl}
          alt="Card image cap"
          style={{
            height: "12rem",
            objectFit: "cover",
          }}
        />
        <div className="card-body">
          <h5 className="card-title">{data.name}</h5>
          <p className="card-text">{data.description}</p>
          <Link to={`${data.id}`} className="btn btn-primary">
            Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
