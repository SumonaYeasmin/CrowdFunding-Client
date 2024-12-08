import React, { useContext } from 'react';

import { Navigate, useLocation } from 'react-router-dom';

import { AuthContext } from '../providers/AuthProviders';
import Loader from '../components/Loader';

const PrivateRoute = ({children}) => {

   
    const {user,loading} =useContext(AuthContext)
    // console.log(user);
    const location = useLocation();
    // console.log(location);

    if(loading){
        return <Loader/>
    }

    if(user){
        return children;
    }

    return <Navigate state={location.pathname} to={'/user-login'}></Navigate>
};

export default PrivateRoute;