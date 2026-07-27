export default function Box({ box }) {
    const { iconName: Icon, title, description } = box;

    return (
        <div className="p-10 rounded-4xl flex flex-col gap-5 bg-white/90 dark:bg-neutral-900 hover:-translate-y-4 duration-500 transition-all *:duration-1000 border border-soft-orange dark:border-gray-800 z-1">
            <div className="w-fit p-3 mb-4 rounded-xl shadow-sm dark:shadow-soft-orange">
                <Icon className="w-6 stroke-soft-orange dark:stroke-seashell" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-gray-100">{title}</h3>
            <p className="text-base font-medium text-left text-slate-600 dark:text-gray-300">{description}</p>
        </div>
    );
}
