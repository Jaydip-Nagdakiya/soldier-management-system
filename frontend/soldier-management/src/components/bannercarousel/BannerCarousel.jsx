import "./BannerCarousel.css";
import b2 from "../../assets/images/b2.jpg";
import b6 from "../../assets/images/b6.jpg";
import b9 from "../../assets/images/b9.jpg";
import b8 from "../../assets/images/b8.png";
import b5 from "../../assets/images/b5.jpg";
import b1 from "../../assets/images/b1.jpg";

function BannerCarousel() {
  const banner = [
    { path: b2 },
    { path: b6 },
    { path: b9 },
    { path: b8 },
    { path: b5 },
    { path: b1 },
  ];
  return (
    <div className="container-fluid">
      <div
        id="bannerCarousel"
        className="carousel slide shadow rounded mx-3 animate-slideup"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-inner">
          {banner.map((item, index) => (
            <div
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              key={index}
            >
              <img
                src={item.path}
                className="d-block w-100 ds-banner"
                alt={`Slide ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BannerCarousel;
