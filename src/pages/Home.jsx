
import AboutUs from "../components/AboutUs";
import Help from "../components/Help";
import JoinCommunity from "../components/JoinCommunity";
import Slider from "../pages/Slider";

const Home = () => {
    return (
        <div className="container mx-auto">
             <Slider></Slider>
             <AboutUs/>
             <JoinCommunity/>
             <Help/>
        </div>
    );
};

export default Home;