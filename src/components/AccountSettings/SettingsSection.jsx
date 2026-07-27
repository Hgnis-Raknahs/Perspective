export default function SettingsSection({ title, description, children }) {
    return (
        <section className="w-full p-6 flex flex-col gap-6 rounded-xl shadow-lg bg-white dark:bg-neutral-800">
            <div className="flex flex-col gap-1 *:duration-1000">
                <p className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                    {title}
                </p>
                <p className="text-sm font-normal text-gray-800 dark:text-gray-200">
                    {description}
                </p>
            </div>
            {children}
        </section>
    );
}
