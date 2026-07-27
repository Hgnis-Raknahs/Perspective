import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store/store.js";
import { Provider } from "react-redux";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { AuthLayout, Footer, Login } from "./components/index";
import Home from "./pages/Home";
import AddPost from "./pages/AddPost";
import Signup from "./pages/Signup";
import EditPost from "./pages/EditPost";
import Post from "./pages/Post";
import AllPosts from "./pages/AllPosts";
import About from "./pages/About.jsx";
import MyPosts from "./pages/MyPosts.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import AccountSettings from "./pages/AccountSettings.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: (
                    <>
                        <Home />
                        <Footer />
                    </>
                ),
            },
            {
                path: "/about",
                element: (
                    <>
                        <About />
                        <Footer />
                    </>
                ),
            },
            {
                path: "/login",
                element: (
                    <AuthLayout authentication={false}>
                        <Login />
                    </AuthLayout>
                ),
            },
            {
                path: "/signup",
                element: (
                    <AuthLayout authentication={false}>
                        <Signup />
                    </AuthLayout>
                ),
            },
            {
                path: "/all-posts",
                element: (
                    <AuthLayout authentication>
                        <AllPosts />
                    </AuthLayout>
                ),
            },
            {
                path: "/add-post",
                element: (
                    <AuthLayout authentication>
                        <AddPost />
                    </AuthLayout>
                ),
            },
            {
                path: "/my-profile",
                element: (
                    <AuthLayout authentication>
                        <MyProfile />
                    </AuthLayout>
                ),
            },
            {
                path: "/my-posts",
                element: (
                    <AuthLayout authentication>
                        <MyPosts />
                    </AuthLayout>
                ),
            },
            {
                path: "/account-settings",
                element: (
                    <AuthLayout authentication>
                        <AccountSettings />
                    </AuthLayout>
                ),
            },
            {
                path: "/edit-post/:slug",
                element: (
                    <AuthLayout authentication>
                        <EditPost />
                    </AuthLayout>
                ),
            },
            {
                path: "/post/:slug",
                element: <Post />,
            },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>,
);
