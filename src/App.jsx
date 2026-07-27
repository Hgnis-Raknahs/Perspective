import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router";
import { useNavigate } from "react-router";
import Navbar from "./components/Header/Navbar";

export default function App() {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.theme.theme);

    useEffect(() => {
        if (theme === "light") {
            document.documentElement.classList.remove("dark");
            localStorage.theme = "light";
        } else if (theme === "dark") {
            document.documentElement.classList.add("dark");
            localStorage.theme = "dark";
        }
    }, [theme]);

    const isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn"));

    function timeOut() {
        setTimeout(() => {
            setLoading(false);
        }, 5000);
    }

    useEffect(() => {
        if (isLoggedIn) {
            authService
                .getCurrentUser()
                .then((userData) => {
                    if (userData) {
                        dispatch(login(userData));
                        navigate("/");
                    } else {
                        dispatch(logout());
                    }
                })
                .catch((error) => {
                    console.log(error);
                })
                .finally(timeOut());
        } else {
            timeOut();
        }
    }, [dispatch, isLoggedIn, navigate]);

    return loading ? (
        <div className="bg-background h-screen w-screen dark:bg-background2 relative">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <h1 className="font-playfair-display font-bold text-5xl md:text-8xl text-neutral-800 dark:text-seashell">Perspective...</h1>
            </div>
        </div>
    ) : (
        <div className="bg-background flex min-h-screen min-w-100 flex-col dark:bg-background2">
            <Navbar />
            <Outlet />
        </div>
    );
}
