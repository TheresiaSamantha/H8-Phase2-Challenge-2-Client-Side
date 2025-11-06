export default function PublikHome() {
  return (
    <>
      {/* Home Public Section */}
      {/* Header */}
      <header
        className="w3-display-container w3-content w3-wide"
        style={{ maxWidth: 1600, minWidth: 500 }}
        id="home"
      >
        <img
          src="https://www.w3schools.com/w3images/hamburger.jpg"
          alt="Hamburger Catering"
          width={1600}
          height={800}
        />
        <div className="w3-display-bottomright w3-padding-large w3-opacity">
          <h1 className="w3-xxlarge">Cozy Dish</h1>
        </div>
      </header>
      {/* End Header */}
      {/* About us */}
      <div className="col-12 col-lg-8 offset-lg-3 my-5">
        <div className="row">
          <div className="col-12 col-md-6 border-end p-5 text-left">
            <img
              src="https://www.w3schools.com/w3images/tablesetting2.jpg"
              width="350px"
              alt="sofa"
            />
          </div>
          <div className="col-12 col-md-6 p-5 text-left">
            <div className="form-signin m-auto">
              <h1 className="h3 mb-3 display-1">About Cozy Dish</h1>
              <h6>Welcome to Cozy Dish — where comfort meets flavor.</h6>
              <p>
                Kami percaya bahwa makanan yang lezat bukan hanya soal rasa,
                tapi juga suasana. Di Cozy Dish, setiap hidangan kami dibuat
                dengan bahan-bahan segar, resep penuh cinta, dan sentuhan
                kehangatan rumah. Dari sajian klasik yang mengingatkan masa
                kecil hingga kreasi modern yang menggugah selera, kami ingin
                setiap kunjunganmu terasa seperti menikmati makan bersama
                keluarga dan teman terdekat. Jadi, duduk santai, nikmati aroma
                yang menenangkan, dan biarkan kami menyajikan pengalaman kuliner
                yang cozy, penuh cita rasa, dan tak terlupakan.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* End About us */}
      <hr />
      {/* End Home Public */}
    </>
  );
}
