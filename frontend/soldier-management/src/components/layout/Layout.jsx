import "./Layout.css";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { Outlet } from "react-router-dom";

function Layout() {
    return ( 
        <div className="layout d-flex flex-column">
            <Navbar/>
            <main className="main-content">
                <Outlet/>
            </main>
            <Footer/>
        </div>
     );
}

export default Layout;