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
const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayouts></MainLayouts>,
        children:[
            {
                path: '/',
                element: <Home/>
            },
            {
                path: '/all-campaign',
                element: <AllCampaign/>
            },
            {
                path: '/add-campaign',
                element: <AddCampaign/>
            },
            {
                path: '/my-campaign',
                element:<MyCampaign/>
            },
            {
                path: '/my-donation',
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

        ]
    },
]);

export default router;