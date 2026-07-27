export default function TextField({ label, value, onChange, type = "text", placeholder, autoComplete, required = true }) {
    return (
        <div className="*:duration-1000">
            <label className="text-base font-semibold text-gray-800 dark:text-gray-200">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="text-slate-900 dark:text-slate-100 relative">
                <input
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    value={value}
                    type={type}
                    onChange={(e) => onChange(e.target.value)}
                    className="font-normal w-full px-3 py-2 rounded-lg border border-black dark:border-gray-500 focus:outline outline-gray-900 dark:outline-white placeholder:text-gray-500 dark:placeholder:text-gray-400 placeholder:italic"
                />
            </div>
        </div>
    );
}
