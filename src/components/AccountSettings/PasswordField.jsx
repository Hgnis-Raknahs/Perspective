import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordField({ label, value, onChange, placeholder = "must have at least 8 characters", autoCompleteName = "current-password", required = true }) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div className="*:duration-1000">
            <label className="text-base font-semibold text-gray-800 dark:text-gray-200">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="text-neutral-900 dark:text-neutral-100 relative">
                <input
                    autoComplete={isVisible ? "off" : autoCompleteName}
                    inputMode="text"
                    minLength={8}
                    placeholder={placeholder}
                    value={value}
                    type={isVisible ? "text" : "password"}
                    onChange={(e) => onChange(e.target.value)}
                    className="font-normal w-full pl-3 pr-12 py-2 rounded-lg border border-black dark:border-gray-500 focus:outline outline-gray-900 dark:outline-white placeholder:text-gray-500 dark:placeholder:text-gray-400 placeholder:italic"
                />
                <div className="absolute top-2 right-1 *:stroke-[1.3]">
                    {isVisible ? (
                        <EyeOff
                            className="cursor-pointer mx-2"
                            onClick={() => setIsVisible(false)}
                        />
                    ) : (
                        <Eye
                            className="cursor-pointer mx-2"
                            onClick={() => setIsVisible(true)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
