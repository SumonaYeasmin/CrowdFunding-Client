
import { Helmet } from "react-helmet-async";
import AboutUs from "../components/AboutUs";
import Help from "../components/Help";
import JoinCommunity from "../components/JoinCommunity";
import RunningCampaign from "../components/RunningCampaign";
import Slider from "../pages/Slider";
import { Bounce, Fade, Slide, Zoom } from "react-awesome-reveal";

const Home = () => {
    return (
        <div className="container mx-auto min-h-[calc(100vh-445px)">
            <Helmet>
                <title>Home | Crowd Funding</title>
            </Helmet>
            <Zoom>
                <Slider></Slider>
            </Zoom>
            <Slide>
                <RunningCampaign />
            </Slide>
            <Bounce>
                <AboutUs />
            </Bounce>
            <Slide direction="right">
                <JoinCommunity />
            </Slide>
            <Slide>
                <Help />
            </Slide>
        </div>
    );
};

export default Home;