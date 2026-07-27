import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";
import { LogOut } from "lucide-react";

export default function LogoutBtn({ className }) {
    const dispatch = useDispatch();
    // todo: create .catch block
    const logoutHandler = () => {
        authService
            .logOut(localStorage.sessionId)
            .then(() => {
                localStorage.setItem("isLoggedIn", "false");
                localStorage.removeItem("sessionId");
                dispatch(logout());
            })
            .catch();
    };
    return (
        <button
            className={`${className}`}
            onClick={logoutHandler}>
            <LogOut className="w-6 stroke-2 stroke-red-600 dark:stroke-red-50 mr-3" />
            <p>Sign out</p>
        </button>
    );
}
