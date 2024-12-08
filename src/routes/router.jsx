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
import UpdateCampaign from "../pages/UpdateCampaign";
import PrivateRoute from "../pages/PrivateRoute";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayouts></MainLayouts>,
        errorElement: <NotFound />,
        children:[
            {
                path: '/',
                element: <Home/>
            },
           
            {
                path: '/campaigns',
                element: <AllCampaign/>,
                loader: ()=>fetch('https://crowd-funding-server-pi.vercel.app/allCampaings')
            },
            {
                path: '/addCampaign',
                element: <PrivateRoute><AddCampaign/></PrivateRoute>
            },
            {
                path: '/myCampaign',
                element: <PrivateRoute><MyCampaign/></PrivateRoute>,
                loader: ()=>fetch('https://crowd-funding-server-pi.vercel.app/allCampaings')
            },
            {
                path: '/myDonations',
                element: <PrivateRoute><MyDonation/></PrivateRoute>,
                loader: ()=>fetch('https://crowd-funding-server-pi.vercel.app/myDonations')
            },
            {
                path: '/user-login',
                element:<Login/>
            },
            {
                path: '/user-register',
                element:<Register/>
            },
           
            {
                path: '/campaign/:id',
                element:<PrivateRoute><CampaignDetails/></PrivateRoute>,
                loader: ({ params }) => fetch(`https://crowd-funding-server-pi.vercel.app/allCampaings/${params.id}`)
            },
            {
                path: '/updateCampaign/:id',
                element: <UpdateCampaign />,
                loader: ({ params }) => fetch(`https://crowd-funding-server-pi.vercel.app/allCampaings/${params.id}`)
            },
            // {
            //     path: '*',
            //     element:<NotFound/>
            // },

        ]
    },
]);

export default router;