import { useState } from "react";
import authService from "../appwrite/auth";
import { Link, useNavigate } from "react-router";
import { login } from "../store/authSlice";
import { Button, Input, Logo } from "./index.js";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import service from "../appwrite/config.js";

export default function Signup() {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const create = async (data) => {
        setError("");
        try {
            const userAccountData = await authService.createAccount(data);
            localStorage.setItem("sessionId", userAccountData.$id);
            if (userAccountData) {
                const userData = await authService.getCurrentUser();
                await service.createUserInfo({
                    userId: userData.$id,
                    userName: data.name,
                    userEmail: data.email,
                });
                if (userData) {
                    localStorage.setItem("isLoggedIn", "true");
                    dispatch(login(userData));
                }
                navigate("/");
            }
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="flex items-center justify-center w-full">
            <div className={`mx-auto w-11/12 sm:max-w-lg bg-orange-100 rounded-xl py-10 px-5 sm:p-10 dark:bg-neutral-900`}>
                <div className="mb-4">
                    <span className="flex flex-row justify-center">
                        <Logo className={"text-3xl font-semibold"} />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-medium leading-tight text-neutral-700 dark:text-neutral-300">Sign up to create account</h2>
                <p className="mt-2 text-center text-base font-normal text-neutral-600 dark:text-neutral-300">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium transition-all duration-200 hover:underline text-neutral-600 dark:text-neutral-100">
                        Log In
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

                <form
                    onSubmit={handleSubmit(create)}
                    className="mt-8">
                    <div className="flex flex-col gap-3">
                        <Input
                            autoComplete="name"
                            label="Full Name"
                            placeholder="Enter your full name"
                            {...register("name", {
                                required: true,
                            })}
                        />
                        {errors.name && <span className="pl-2 text-red-600 text-left text-sm">Full Name is required</span>}
                        <Input
                            autoComplete="email"
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address",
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
                        {errors.password && <span className="pl-2 text-red-600 text-left text-sm">Password is required</span>}
                        <Button
                            type="submit"
                            className="w-full cursor-pointer bg-soft-orange text-white text-base font-semibold"
                            disabled={isSubmitting}>
                            {isSubmitting ? "Creating Your Account..." : "Create Account"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
