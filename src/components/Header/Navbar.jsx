import { useDispatch, useSelector } from "react-redux";
import { Logo, LogoutBtn } from "../index";
import { Link, useNavigate, useLocation } from "react-router";
import { toggleTheme } from "../../store/themeSlice";
import { useRef, useState, useEffect } from "react";
import { Newspaper, Settings, User, Sun, Moon, Menu, House, Info, LogIn, UserPlus, FilePlusCorner, ScrollText } from "lucide-react";

export default function Navbar() {
    const authStatus = useSelector((state) => state.auth.status);
    const userData = useSelector((state) => state.auth?.userData);
    const theme = useSelector((state) => state.theme.theme);
    const [menu, setMenu] = useState(false);
    const [userMenu, setUserMenu] = useState(false);
    const menuRef = useRef(null);
    const userMenuRef = useRef(null);
    const location = useLocation();
    const currentPath = location.pathname; // This gives you something like "/about"

    useEffect(() => {
        const handleClickOutside = (e) => {
            // Check if the click occurred outside the referenced menu element
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenu(false);
            }
        };

        if (menu) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup the event listener on unmount or when menu closes
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menu]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            // Check if the click occurred outside the referenced menu element
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setUserMenu(false);
            }
        };

        if (userMenu) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup the event listener on unmount or when menu closes
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [userMenu]);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const navItems = [
        {
            name: "Home",
            slug: "/",
            active: true,
        },
        {
            name: "About",
            slug: "/about",
            active: true,
        },
        {
            name: "Login",
            slug: "/login",
            active: !authStatus,
        },
        {
            name: "Sign up",
            slug: "/signup",
            active: !authStatus,
        },
        {
            name: "All Posts",
            slug: "/all-posts",
            active: authStatus,
        },
        {
            name: "Add Post",
            slug: "/add-post",
            active: authStatus,
        },
    ];

    return (
        <div className="w-full border-b-2 border-gray-200 dark:border-vanilla-cream fixed backdrop-blur-3xl z-999">
            <header className="mx-auto my-4 w-full text-slate-800 select-none md:w-11/12 lg:w-9/12 xl:w-8/12 2xl:w-7/12 dark:text-neutral-200">
                <nav className="flex flex-row gap-3">
                    <div className="mr-auto ml-4 flex items-center md:mr-0 md:ml-0">
                        <Link to="/">
                            <Logo className={"text-3xl font-bold md:text-4xl"} />
                        </Link>
                    </div>

                    {/* for desktop */}
                    <ul className="ml-auto hidden items-center gap-6 md:flex">
                        {navItems.map((item) =>
                            item.active ? (
                                <li key={item.name}>
                                    <button
                                        className={`cursor-pointer font-[450] text-base text-neutral-950 dark:text-white/85 px-4 py-2 rounded-xl hover:duration-300 ${currentPath === item.slug ? "bg-neutral-400/10 dark:bg-neutral-400/15" : "hover:bg-neutral-400/10 dark:hover:bg-neutral-400/15"}`}
                                        onClick={() => navigate(item.slug)}>
                                        {item.name}
                                    </button>
                                </li>
                            ) : null,
                        )}
                        {/* for desktop navbar */}
                        <button
                            onClick={() => dispatch(toggleTheme(theme === "light" ? "dark" : "light"))}
                            className="flex cursor-pointer items-center justify-center p-2 text-slate-600 transition duration-250 dark:text-white rounded-full hover:bg-neutral-400/10 dark:hover:bg-neutral-400/20"
                            aria-label="Toggle dark/light mode"
                            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
                            {theme === "dark" ? (
                                // Sun icon for dark mode
                                <Sun className="size-6 md:size-7 stroke-[1.5] fill-neutral-300 stroke-neutral-300" />
                            ) : (
                                // Moon icon for light mode
                                <Moon className="size-6 md:size-7 stroke-0 fill-neutral-950" />
                            )}
                        </button>

                        {authStatus && (
                            <li>
                                <div
                                    className="cursor-pointer rounded-xl size-10 relative bg-neutral-800 dark:bg-vanilla-cream flex items-center duration-1000"
                                    ref={menuRef}
                                    onClick={() => setMenu(!menu)}>
                                    <p className="text-orange-300 dark:text-neutral-800 text-xl font-semibold mx-auto duration-1000">{userData?.name?.charAt(0).toUpperCase()}</p>
                                    {menu && (
                                        <ul
                                            className="w-60 h-fit border-2 border-sandstone dark:border-neutral-500 absolute right-0 top-11 rounded-xl bg-seashell dark:bg-zinc-900 p-2 z-99 
                                        *:cursor-pointer">
                                            <li className="p-2.5 flex justify-between items-center">
                                                <div className="size-10 bg-neutral-800 dark:bg-vanilla-cream rounded-full flex justify-center items-center text-orange-300 dark:text-neutral-800 font-semibold text-xl">{userData?.name?.charAt(0).toUpperCase()}</div>
                                                <div className="w-35">
                                                    <h2 className="text-lg wrap-anywhere font-semibold capitalize text-gray-800 dark:text-gray-100 select-all">{userData?.name}</h2>
                                                    <p className="text-sm wrap-anywhere font-medium text-gray-600 dark:text-gray-300 select-all">{userData?.email}</p>
                                                </div>
                                            </li>
                                            <li className="h-px bg-sandstone dark:bg-neutral-400 my-2"></li>
                                            <Link to="/my-profile">
                                                <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                    <User className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                    <p className="text-base font-medium">My profile</p>
                                                </li>
                                            </Link>
                                            <Link to="/my-posts">
                                                <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                    <Newspaper className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                    <p className="text-base font-medium">My posts</p>
                                                </li>
                                            </Link>
                                            <Link to="/account-settings">
                                                <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                    <Settings className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                    <p className="text-base font-medium">Account settings</p>
                                                </li>
                                            </Link>
                                            <li>
                                                <LogoutBtn className="text-red-600 dark:text-white p-2.5 hover:rounded-xl hover:bg-red-100 hover:dark:bg-red-600 font-semibold inline-flex w-full cursor-pointer" />
                                            </li>
                                        </ul>
                                    )}
                                </div>
                            </li>
                        )}
                    </ul>

                    {/* for mobile navbar */}
                    <div className="mr-4 cursor-pointer md:hidden flex items-center">
                        <button
                            onClick={() => dispatch(toggleTheme(theme === "light" ? "dark" : "light"))}
                            className="flex cursor-pointer items-center justify-center px-3 py-2 text-slate-800 transition duration-250 dark:text-white"
                            aria-label="Toggle dark/light mode"
                            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
                            {theme === "dark" ? (
                                // Sun icon for dark mode
                                <Sun className="size-6 md:size-7 stroke-[1.5] fill-neutral-300 stroke-neutral-300" />
                            ) : (
                                // Moon icon for light mode
                                <Moon className="size-6 md:size-7 stroke-0 fill-neutral-950" />
                            )}
                        </button>

                        {authStatus ? (
                            <div
                                className="cursor-pointer rounded-xl size-9 relative bg-neutral-800 dark:bg-vanilla-cream flex items-center"
                                ref={userMenuRef}
                                onClick={() => setUserMenu(!userMenu)}>
                                <p className="text-orange-300 dark:text-neutral-800 text-xl font-semibold mx-auto">{userData.name?.charAt(0).toUpperCase()}</p>
                                {userMenu && (
                                    <ul
                                        className="w-60 h-fit border-2 border-sandstone dark:border-neutral-500 absolute right-0 top-10 rounded-xl bg-white dark:bg-zinc-900 p-2 z-99 
                                        *:cursor-pointer">
                                        <li className="p-2.5 flex flex-row justify-between">
                                            <div
                                                className="size-10 bg-neutral-800 dark:bg-vanilla-cream rounded-full flex justify-center items-center text-orange-300
                                            dark:text-neutral-800 font-semibold text-xl">
                                                {userData.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="w-35">
                                                <h2 className="text-lg wrap-anywhere font-semibold capitalize text-gray-800 dark:text-gray-100 select-all">{userData.name}</h2>
                                                <p className="text-sm wrap-anywhere font-medium text-gray-600 dark:text-gray-300 select-all">{userData.email}</p>
                                            </div>
                                        </li>
                                        <li className="h-px bg-soft-orange dark:bg-neutral-500 my-2"></li>
                                        <Link to="/">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <House className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Home</p>
                                            </li>
                                        </Link>
                                        <Link to="/about">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <Info className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">About</p>
                                            </li>
                                        </Link>
                                        <Link to="/my-profile">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <User className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">My profile</p>
                                            </li>
                                        </Link>
                                        <Link to="/my-posts">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <Newspaper className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">My posts</p>
                                            </li>
                                        </Link>
                                        <Link to="/all-posts">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <ScrollText className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">All posts</p>
                                            </li>
                                        </Link>
                                        <Link to="/add-post">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                {/* <Newspaper className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" /> */}
                                                <FilePlusCorner className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Add posts</p>
                                            </li>
                                        </Link>
                                        <Link to="/account-settings">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <Settings className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Account settings</p>
                                            </li>
                                        </Link>
                                        <li>
                                            <LogoutBtn className="text-red-600 dark:text-white p-2.5 hover:rounded-xl hover:bg-red-100 hover:dark:bg-red-600 font-semibold inline-flex w-full cursor-pointer" />
                                        </li>
                                    </ul>
                                )}
                            </div>
                        ) : (
                            <div
                                className="relative"
                                ref={userMenuRef}
                                onClick={() => setUserMenu(!userMenu)}>
                                <Menu className="fill-black dark:fill-white stroke-[1.5] size-7 ml-1" />
                                {userMenu && (
                                    <ul className="w-40 h-fit border-2 border-sandstone dark:border-soft-orange absolute right-0 top-12 rounded-xl bg-white dark:bg-zinc-900 p-2 z-99 *:cursor-pointer">
                                        <Link to="/">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <House className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Home</p>
                                            </li>
                                        </Link>
                                        <Link to="/about">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <Info className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">About</p>
                                            </li>
                                        </Link>
                                        <Link to="/login">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <LogIn className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Login</p>
                                            </li>
                                        </Link>
                                        <Link to="/signup">
                                            <li className="p-2.5 dark:hover:bg-zinc-800 hover:rounded-xl hover:bg-orange-100 inline-flex w-full">
                                                <UserPlus className="w-6 stroke-2 stroke-gray-800 dark:stroke-gray-50 mr-3" />
                                                <p className="text-base font-medium">Sign Up</p>
                                            </li>
                                        </Link>
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>
                </nav>
            </header>
        </div>
    );
}
