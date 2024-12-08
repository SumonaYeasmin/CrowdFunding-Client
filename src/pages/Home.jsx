
import { Helmet } from "react-helmet-async";
import AboutUs from "../components/AboutUs";
import Help from "../components/Help";
import JoinCommunity from "../components/JoinCommunity";
import RunningCampaign from "../components/RunningCampaign";
import Slider from "../pages/Slider";

const Home = () => {
    return (
        <div className="container mx-auto min-h-[calc(100vh-445px)">
             <Helmet>
                <title>Home | Crowd Funding</title>
            </Helmet>
             <Slider></Slider>
             <RunningCampaign/>
             <AboutUs/>
             <JoinCommunity/>
             <Help/>
        </div>
    );
};

export default Home;