export default function PostCardSkeleton() {
    return (
        <div className="p-4">
            <div className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-300 rounded-xl p-4 flex flex-col gap-5 animate-pulse">
                {/* Featured image */}
                <div className="rounded-xl w-full overflow-hidden">
                    <div className="w-100 h-65 bg-blue-gray"></div>
                </div>
                {/* Title */}
                <div className="rounded-xl w-full h-5 bg-blue-gray"></div>
                <div className="flex items-center gap-4">
                    {/* Avatar circle */}
                    <div className="size-8 rounded-full bg-blue-gray"></div>
                    {/* Username */}
                    <div className="w-20 h-4 bg-blue-gray rounded-xl"></div>
                </div>
            </div>
        </div>
    );
}
