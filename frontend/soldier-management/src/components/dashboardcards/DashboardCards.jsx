import { NavLink } from "react-router-dom";
import cards from "../../data/dashboardData";


function DashboardCards() {
  
  return (
    <div className="row g-3 mt-3 ">
      {cards.map((item, index) => (
        <div className="col-md-4 " key={index}>
          <div className="card shadow-sm h-100 hover-card">
            <div className="card-body">
              <h5 className="card-title">{item.cardTitle}</h5>
              <p className="card-text">{item.cardText}</p>
              <NavLink  className="btn btn-army" to={item.path}>{item.name}</NavLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
