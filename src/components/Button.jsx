export default function Button({
    disabled,
    children,
    // type = 'button',
    // bgColor = 'bg-blue-600',
    // darkBgColor,
    // textColor = 'text-white',
    className = "",
    ...props
}) {
    if (disabled) {
        return (
            <button
                className={`rounded-lg mt-2 px-4 py-2 w-full cursor-pointer bg-soft-orange text-white dark:text-gray-50 text-base font-semibold `}
                {...props}
                disabled>
                {children}
            </button>
        );
    }

    return (
        <button
            className={`rounded-lg mt-2 px-4 py-2 ${className}`}
            {...props}>
            {children}
        </button>
    );
}
