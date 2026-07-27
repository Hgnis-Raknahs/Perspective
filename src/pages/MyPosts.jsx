import { useState, useEffect, useRef, useCallback } from "react";
import { PostCard } from "../components/index";
import appwriteService from "../appwrite/config";
import {
    CircleAlert,
    CircleCheckBig,
    FilePlus,
    Newspaper,
    Telescope,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import PostCardSkeleton from "../components/PostCardSkeleton";

const LIMIT = 12;

export default function MyPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false); // subsequent loads
    const [hasMore, setHasMore] = useState(true);
    const [cursor, setCursor] = useState(null); // last doc $id for pagination
    const sentinelRef = useRef(null); // bottom sentinel element
    const userId = useSelector((state) => state.auth?.userData?.$id);
    const userName = useSelector((state) => state.auth?.userData?.name);

    let activePosts = 0;
    let inactivePosts = 0;

    const fetchPosts = useCallback(
        async (currentCursor = null) => {
            try {
                const response = await appwriteService.getMyPosts(
                    userId,
                    currentCursor,
                );
                if (!response) return;

                const newPosts = response.rows ?? [];

                setPosts((prev) =>
                    currentCursor ? [...prev, ...newPosts] : newPosts,
                );

                // If we got fewer than the limit, there's nothing left to fetch
                setHasMore(newPosts.length === LIMIT);

                // Save the $id of the last post to use as the next cursor
                if (newPosts.length > 0) {
                    setCursor(newPosts[newPosts.length - 1].$id);
                }
            } catch (err) {
                console.error("Error fetching posts:", err);
            }
        },
        [userId],
    );

    // ── Initial load ───────────────────────────────────────────────────────
    useEffect(() => {
        fetchPosts(null).finally(() => setLoading(false));
    }, [fetchPosts]);

    // ── Intersection Observer — fires when sentinel enters the viewport ─────
    useEffect(() => {
        if (!hasMore || loading) return;

        const observer = new IntersectionObserver(
            async ([entry]) => {
                if (!entry.isIntersecting || loadingMore) return;
                setLoadingMore(true);
                await fetchPosts(cursor);
                setLoadingMore(false);
            },
            { threshold: 0.1 },
        );

        const el = sentinelRef.current;
        if (el) observer.observe(el);

        return () => {
            if (el) observer.unobserve(el);
        };
    }, [cursor, hasMore, loading, loadingMore, fetchPosts]);

    // useEffect(() => {
    //     appwriteService
    //         .getMyPosts(userId)
    //         .then((posts) => {
    //             if (posts.total > 0) {
    //                 setPosts(posts.rows);
    //             }
    //         })
    //         .finally(() => {
    //             setLoading(false);
    //         });
    // }, [userId]);

    for (let post of posts) {
        if (post.status === "Active") {
            activePosts += 1;
        } else if (post.status === "Inactive") {
            inactivePosts += 1;
        }
    }

    // if (loading) {
    //     return (
    //         <article className="w-full my-auto ">
    //             <section className="flex flex-col items-center gap-5 px-4 lg:px-0">
    //                 <LoaderCircle className="size-12 motion-safe:animate-spin stroke-gray-800 dark:stroke-button stroke-3" />
    //                 <p className="px-4 sm:px-0 text-lg lg:text-[18px] font-medium text-gray-700 text-center sm:text-justify dark:text-gray-300">
    //                     Please wait while your posts are loading...
    //                 </p>
    //             </section>
    //         </article>
    //     );
    // }

    if (loading) {
        return (
            <article className="w-full mt-30 mb-20">
                <section className="flex flex-col items-center gap-4 px-4 lg:px-0">
                    <h1 className="text-[40px] font-bold text-gray-800 dark:text-gray-100">
                        My Posts
                    </h1>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 px-0 sm:px-2 lg:px-3 2xl:px-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <PostCardSkeleton key={i} />
                        ))}
                    </div>
                </section>
            </article>
        );
    }

    // if there are no posts then show no posts are available
    if (posts.length === 0) {
        return (
            <article className="w-full my-auto">
                <section className="flex flex-col items-center gap-5 px-4 lg:px-0 *:duration-1000">
                    <Newspaper className="w-50 h-fit stroke-1 stroke-gray-800 dark:stroke-gray-50" />
                    <h2 className="text-[24px] sm:text-3xl md:text-[36px] font-bold text-gray-800 dark:text-gray-200">
                        No Posts Yet!
                    </h2>
                    <p className="px-4 sm:px-0 text-base lg:text-[18px] font-medium text-gray-700 text-center sm:text-justify dark:text-gray-300">
                        You haven't created any posts yet. Share your thoughts,
                        stories, and ideas with the world!
                    </p>
                    <div className="flex flex-col md:flex-row items-center mx-auto gap-6">
                        <Link to="/add-post">
                            <button className="px-4 py-3 inline-flex rounded-lg bg-gray-900 dark:bg-gray-100 justify-between items-center gap-4 cursor-pointer active:scale-95 *:duration-1000">
                                <FilePlus className="stroke-white dark:stroke-gray-900" />
                                <p className="text-base font-medium text-white dark:text-gray-900">
                                    Create your first post
                                </p>
                            </button>
                        </Link>
                        <Link to="/all-posts">
                            <button className="px-4 py-3 inline-flex rounded-lg bg-gray-900 dark:bg-gray-100 justify-between items-center gap-4 cursor-pointer active:scale-95 *:duration-1000">
                                <Telescope className="stroke-white dark:stroke-gray-900" />
                                <p className="text-base font-medium text-white dark:text-gray-900">
                                    Explore all posts
                                </p>
                            </button>
                        </Link>
                    </div>
                </section>
            </article>
        );
    }

    return (
        <article className="w-full mt-30 mb-20">
            <section className="flex flex-col items-center gap-4 px-4 lg:px-0">
                <h1
                    className="text-3xl md:text-[40px] font-bold text-gray-800
                    dark:text-gray-100">
                    My Posts
                </h1>
                <div className="flex items-center gap-1 text-base font-medium md:text-lg md:font-medium *:px-4 *:py-2">
                    <span className="text-green-700 dark:text-green-300">
                        Active Posts:&nbsp;{activePosts}
                    </span>
                    <span className="text-yellow-700 dark:text-yellow-400">
                        Inactive Posts:&nbsp;{inactivePosts}
                    </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 px-0 sm:px-2 lg:px-3 2xl:px-4">
                    {posts.map((post) => (
                        <div
                            key={post.$id}
                            className="p-4 w-fit relative group">
                            <div
                                className={`inline-flex items-center gap-1.5 absolute z-98 top-4.25 right-4.25 px-2 py-1 rounded-xl text-sm font-medium group-hover:top-1.75 group-hover:right-1.75 duration-500
                                ${post.status === "Active" ? "text-green-800 dark:text-green-100 bg-green-100 dark:bg-green-900" : "text-yellow-800 dark:text-yellow-100 bg-yellow-100 dark:bg-yellow-900"}`}>
                                {post.status === "Active" ? (
                                    <CircleCheckBig className="size-4" />
                                ) : (
                                    <CircleAlert className="size-4" />
                                )}
                                {post.status}
                            </div>
                            <PostCard
                                post={post}
                                userName={userName}
                            />
                        </div>
                    ))}

                    {/* Skeleton cards appended while loading next page */}
                    {loadingMore &&
                        Array.from({ length: 4 }).map((_, i) => (
                            <PostCardSkeleton key={`more-${i}`} />
                        ))}
                </div>

                {/* Invisible sentinel — observed to trigger next page fetch */}
                {hasMore && (
                    <div
                        ref={sentinelRef}
                        className="h-10 w-full"
                        aria-hidden
                    />
                )}

                {/* End-of-feed message */}
                {!hasMore && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                        You've reached the end!
                    </p>
                )}
            </section>
        </article>
    );
}
