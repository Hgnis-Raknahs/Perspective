import { useState, useEffect, useRef, useCallback } from "react";
import { PostCard } from "../components/index";
import appwriteService from "../appwrite/config";
import { Newspaper } from "lucide-react";
import PostCardSkeleton from "../components/PostCardSkeleton";

const LIMIT = 12;

export default function AllPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false); // subsequent loads
    const [hasMore, setHasMore] = useState(true);
    const [cursor, setCursor] = useState(null); // last doc $id for pagination
    const sentinelRef = useRef(null); // bottom sentinel element

    const [userNames, setUserNames] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("userIdAndUserName") ?? "{}") ?? {};
        } catch {
            return {};
        }
    });

    // ── Fetch a page of posts ──────────────────────────────────────────────
    const fetchPosts = useCallback(async (currentCursor = null) => {
        try {
            const response = await appwriteService.getPosts(currentCursor);
            if (!response) return;

            const newPosts = response.rows ?? [];

            setPosts((prev) => (currentCursor ? [...prev, ...newPosts] : newPosts));

            // If we got fewer than the limit, there's nothing left to fetch
            setHasMore(newPosts.length === LIMIT);

            // Save the $id of the last post to use as the next cursor
            if (newPosts.length > 0) {
                setCursor(newPosts[newPosts.length - 1].$id);
            }
        } catch (err) {
            console.error("Error fetching posts:", err);
        }
    }, []);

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

    // ── Fetch missing usernames whenever posts list grows ──────────────────
    useEffect(() => {
        if (posts.length === 0) return;

        const fetchMissingNames = async () => {
            const missingUserIds = [...new Set(posts.filter((post) => post.userId && !userNames[post.userId]).map((post) => post.userId))];
            if (missingUserIds.length === 0) return;

            const results = await Promise.allSettled(missingUserIds.map((uid) => appwriteService.getUserName(uid)));

            const newNames = {};
            results.forEach((result, i) => {
                if (result.status === "fulfilled") {
                    const name = result.value?.rows[0]?.userName;
                    if (name) newNames[missingUserIds[i]] = name;
                }
            });

            if (Object.keys(newNames).length > 0) {
                setUserNames((prev) => {
                    const merged = { ...prev, ...newNames };
                    localStorage.setItem("userIdAndUserName", JSON.stringify(merged));
                    return merged;
                });
            }
        };

        fetchMissingNames();
    }, [posts]);

    // useEffect(() => {
    //     appwriteService
    //         .getPosts()
    //         .then((postsResponse) => {
    //             if (postsResponse && postsResponse.total > 0) {
    //                 setPosts(postsResponse.rows);
    //             }
    //         })
    //         .catch((err) => console.error("Error fetching posts:", err))
    //         .finally(() => {
    //             setLoading(false);
    //         });
    // }, []);

    // useEffect(() => {
    //     if (posts.length === 0) return;

    //     const fetchMissingNames = async () => {
    //         // get unique user ids
    //         const missingUserIds = [
    //             ...new Set(
    //                 posts
    //                     .filter(
    //                         (post) => post.userId && !userNames[post.userId],
    //                     )
    //                     .map((post) => post.userId),
    //             ),
    //         ];

    //         if (missingUserIds.length === 0) return;

    //         const results = await Promise.allSettled(
    //             missingUserIds.map((uid) => appwriteService.getUserName(uid)),
    //         );

    //         const newNames = {};
    //         results.forEach((result, i) => {
    //             if (result.status === "fulfilled") {
    //                 const name = result.value?.rows[0]?.userName;
    //                 if (name) newNames[missingUserIds[i]] = name;
    //             }
    //         });

    //         if (Object.keys(newNames).length > 0) {
    //             setUserNames((prev) => ({ ...prev, ...newNames }));
    //         }
    //     };

    //     fetchMissingNames();
    // }, [posts]); // Only re-run when the posts array changes dont include userNames

    // if (loading) {
    //     return (
    //         <article className="w-full my-auto ">
    //             <section className="flex flex-col items-center gap-5 px-4 lg:px-0">
    //                 <LoaderCircle className="size-12 motion-safe:animate-spin stroke-gray-800 dark:stroke-button stroke-3" />
    //                 <p className="px-4 sm:px-0 text-lg lg:text-[18px] font-medium text-gray-700 text-center sm:text-justify dark:text-gray-300">
    //                     Please wait while posts are loading...
    //                 </p>
    //             </section>
    //         </article>
    //     );
    // }

    if (loading) {
        return (
            <article className="w-full mt-30 mb-20">
                <section className="flex flex-col items-center gap-4 px-4 lg:px-0">
                    <h1 className="text-[40px] font-bold text-neutral-800 dark:text-neutral-100">All Posts</h1>
                    <p className="text-lg font-medium text-neutral-700 dark:text-neutral-300">Discover amazing content from our community</p>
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
            <article className="w-full my-auto ">
                <section className="flex flex-col items-center gap-5 px-4 lg:px-0">
                    <Newspaper className="w-50 h-fit stroke-1 stroke-neutral-800 dark:stroke-neutral-50" />
                    <h2
                        className="text-[24px] sm:text-3xl md:text-[36px] font-bold text-neutral-800
                    dark:text-neutral-200">
                        No Posts are Available
                    </h2>
                    <p className="px-4 sm:px-0 text-base lg:text-[18px] font-medium text-neutral-700 text-center sm:text-justify dark:text-neutral-300">Be the first to share something amazing with the community!</p>
                </section>
            </article>
        );
    }

    return (
        <article className="w-full mt-30 mb-20">
            <section className="flex flex-col items-center gap-4 px-4 lg:px-0">
                <h1
                    className="text-[40px] font-bold text-gray-800
                    dark:text-gray-100">
                    All Posts
                </h1>
                <p className="text-lg font-medium text-neutral-700 dark:text-neutral-300">Discover amazing content from our community</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 px-0 sm:px-2 lg:px-3 2xl:px-4">
                    {posts.map((post) => (
                        <div
                            key={post.$id}
                            className="p-4">
                            <PostCard
                                post={post}
                                userName={userNames[post.userId]}
                            />
                        </div>
                    ))}

                    {/* Skeleton cards appended while loading next page */}
                    {loadingMore && Array.from({ length: 4 }).map((_, i) => <PostCardSkeleton key={`more-${i}`} />)}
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
                {!hasMore && <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-4">You've reached the end!</p>}
            </section>
        </article>
    );
}
