import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router";
import authService from "../appwrite/auth";
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from "./index";

export default function Login() {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();
    // const [error, setError] = useState("");

    const login = async (data) => {
        // setError("");
        try {
            const loginData = await authService.login(data);
            if (loginData) {
                localStorage.setItem("sessionId", loginData?.$id);
            }
            const userData = await authService.getCurrentUser();
            if (userData) {
                dispatch(authLogin(userData));
                localStorage.setItem("isLoggedIn", "true");
                navigate("/");
            }
        } catch (err) {
            // setError(error.message);
            console.error(err);
        }
    };

    return (
        <div className="flex items-center justify-center w-full m-auto">
            <div className={`mx-auto w-11/12 sm:max-w-lg bg-orange-100 dark:bg-neutral-900 rounded-xl py-10 px-5 sm:p-10`}>
                <div className="mb-4">
                    <span className="flex flex-row justify-center">
                        <Logo className={"text-3xl font-semibold"} />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-medium leading-tight text-neutral-700 dark:text-neutral-300">
                    {/* Sign in to your account */}
                    Log in to your account
                </h2>
                <p className="mt-2 text-center text-base font-normal text-neutral-600 dark:text-neutral-300">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium transition-all duration-200 hover:underline text-neutral-600 dark:text-neutral-100">
                        Register
                    </Link>
                </p>
                {/* {error && (
                    <p className="text-red-600 mt-8 text-center">{error}</p>
                )} */}
                <form
                    onSubmit={handleSubmit(login)}
                    className="mt-8">
                    <div className="flex flex-col gap-3">
                        <Input
                            autoComplete="username"
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address",
                                },
                            })}
                        />
                        {errors.email && <span className="pl-2 text-red-600 text-left text-sm">Email is required</span>}
                        <Input
                            autoComplete="current-password"
                            label="Password"
                            placeholder="Enter your password"
                            isVisible={isVisible}
                            setIsVisible={setIsVisible}
                            {...register("password", {
                                required: true,
                            })}
                        />
                        {errors.password && <span className="pl-2 not-default:text-red-600 text-left text-sm">Password is required</span>}
                        <Button
                            type="submit"
                            className="w-full cursor-pointer bg-soft-orange text-white text-base font-semibold"
                            disabled={isSubmitting}>
                            {/* Sign in */}
                            {isSubmitting ? "Logging you in..." : "Log In"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
