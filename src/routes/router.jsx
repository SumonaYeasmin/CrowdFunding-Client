import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import MainLayouts from "../layouts/MainLayouts";
import Home from "../pages/Home";
import AllCampaign from "../components/AllCampaign";
import AddCampaign from "../components/AddCampaign";
import MyCampaign from "../components/MyCampaign";
import MyDonation from "../components/MyDonation";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import CampaignDetails from "../pages/CampaignDetails";
import Slider from "../pages/Slider";
const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayouts></MainLayouts>,
        children:[
            {
                path: '/',
                element: <Home/>
            },
            // {
            //     path: '/slider',
            //     element:<Slider/>
            // },
            {
                path: '/campaigns',
                element: <AllCampaign/>,
                loader: ()=>fetch('http://localhost:4000/allCampaings')
            },
            {
                path: '/addCampaign',
                element: <AddCampaign/>
            },
            {
                path: '/myCampaign',
                element:<MyCampaign/>
            },
            {
                path: '/myDonations',
                element:<MyDonation/>
            },
            {
                path: '/user-login',
                element:<Login/>
            },
            {
                path: '/register',
                element:<Register/>
            },
           
            {
                path: '/campaign/:id',
                element:<CampaignDetails/>,
                loader: ({ params }) => fetch(`http://localhost:4000/allCampaings/${params.id}`)
            },
            {
                path: '*',
                element:<NotFound/>
            },

        ]
    },
]);

export default router;