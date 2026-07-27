import { useId } from "react";

export default function Select({ options, label, className = "", ...props }) {
    const id = useId();
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="inline-block mb-1 pl-1 text-gray-900 dark:text-gray-100 text-base font-medium">
                    {label}
                </label>
            )}
            <select
                {...props}
                id={id}
                className={`px-3 py-2 rounded-lg bg-white text-black duration-200 
                w-full text-base font-medium cursor-pointer ${className}`}>
                {options?.map((option) => (
                    <option
                        key={option}
                        value={option}
                        className="text-base font-medium cursor-pointer">
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}
