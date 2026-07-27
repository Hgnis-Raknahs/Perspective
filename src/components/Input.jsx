import { Eye, EyeOff } from "lucide-react";
import { useId } from "react";

export default function Input({ label, type, className, isVisible, setIsVisible, ref, ...props }) {
    const id = useId();
    return (
        <div className="w-full">
            {label && (
                <label
                    className="inline-block mb-1 pl-1 text-gray-900 dark:text-gray-100 text-[17px] font-medium"
                    htmlFor={id}>
                    {label}
                </label>
            )}
            {label === "Password" ? (
                <div className="flex items-center rounded-lg overflow-hidden relative">
                    <input
                        type={isVisible ? "text" : "password"}
                        className={`pl-2 pr-12 py-2 bg-seashell dark:bg-neutral-950 outline-none focus:text-neutral-800 dark:focus:text-neutral-200 text-neutral-800 dark:text-neutral-200 duration-200 w-full ${className} placeholder:text-base placeholder:font-normal placeholder:text-neutral-500 dark:placeholder:text-neutral-400 placeholder:italic`}
                        ref={ref}
                        {...props}
                        id={id}
                    />
                    <div className="absolute top-2 right-1 *:stroke-neutral-700 *:dark:stroke-neutral-300">
                        {isVisible ? (
                            <EyeOff
                                className="cursor-pointer mx-2 stroke-[1.4]"
                                onClick={() => setIsVisible(false)}
                            />
                        ) : (
                            <Eye
                                className="cursor-pointer mx-2 stroke-[1.4]"
                                onClick={() => setIsVisible(true)}
                            />
                        )}
                    </div>
                </div>
            ) : (
                <input
                    type={type}
                    className={`px-3 py-2 rounded-lg bg-seashell dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 outline-none focus:text-neutral-800 dark:focus:text-neutral-200 duration-200 w-full ${className} placeholder:text-base placeholder:font-normal placeholder:text-neutral-500 dark:placeholder:text-neutral-400 placeholder:italic`}
                    ref={ref}
                    {...props}
                    id={id}
                />
            )}
        </div>
    );
}
