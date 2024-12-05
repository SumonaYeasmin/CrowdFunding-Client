import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { createContext, useState } from "react";
import { auth } from "../firebase/firebase.config";



export const AuthContext = createContext(null)
const AuthProviders = ({children}) => {
    const [user, setUser] = useState(true);
    const [loading, setLoading] = useState(true);

    // Creat a new user or Registration
    const creatUser = (email, password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword (auth, email,password)
    }
    // Login user
    const loginUser = (email, password)=>{
        setLoading(true);
        return signInWithEmailAndPassword (auth, email, password)
    }
    // Login with Google
    const provider = new GoogleAuthProvider();

    const loginWithGoogle =()=>{
        setLoading(true);
        return signInWithPopup(auth, provider)
    }

    const authInfo ={
        creatUser,
        loginUser,
        loginWithGoogle
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProviders;