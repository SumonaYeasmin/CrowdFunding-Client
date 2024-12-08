import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";



const MainLayouts = () => {
    return (
        <div>
            <Navbar/>
            <div className="container mx-auto min-h-[calc(100vh-450px)]">
               
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayouts;