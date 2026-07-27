export default function UpdateButton({ disabled, onClick, children }) {
    if (disabled) {
        return (
            <button
                className="w-fit ml-auto text-gray-400 dark:text-neutral-500 bg-gray-100 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-700 text-base font-semibold rounded-3xl px-4 py-1.5 duration-1000"
                disabled>
                {children}
            </button>
        );
    }

    return (
        <button
            className="w-fit ml-auto text-gray-100 dark:text-gray-900 bg-gray-800 dark:bg-gray-100 border border-gray-800 dark:gray-100 text-base font-semibold rounded-3xl px-4 py-1.5 duration-1000 cursor-pointer"
            onClick={onClick}>
            {children}
        </button>
    );
}
