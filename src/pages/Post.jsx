import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import appwriteService from "../appwrite/config";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { SquarePen, Trash2 } from "lucide-react";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth?.userData);

    const isAuthor = post && (userData ? post.userId === userData.$id : false);

    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];

    function timeFormatter(localDate) {
        const dateObj = new Date(localDate);

        const month = months[dateObj.getMonth()];
        const day = String(dateObj.getDate()).padStart(2, "0");
        const year = dateObj.getFullYear();

        let hours = dateObj.getHours();
        const minutes = String(dateObj.getMinutes()).padStart(2, "0");
        const seconds = String(dateObj.getSeconds()).padStart(2, "0");

        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12;
        const formattedHours = String(hours).padStart(2, "0");

        const formattedDate = `${month} ${day}, ${year} ${formattedHours}:${minutes}:${seconds} ${ampm}`;
        return formattedDate;
    }

    const localPublishedDate = timeFormatter(post?.$createdAt);
    const localUpdatedDate = timeFormatter(post?.$updatedAt);

    const publishedDate = post?.$createdAt;
    const updatedDate = post?.$updatedAt;

    useEffect(() => {
        // if (slug) {
        //     appwriteService.getPost(slug).then((post) => {
        //         if (post) setPost(post);
        //         else navigate("/");
        //     });
        // } else navigate("/");
        if (!slug) {
            navigate("/");
            return;
        }
        appwriteService.getPost(slug).then((post) => {
            if (post) {
                setPost(post);
            } else {
                navigate("/");
            }
        });
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                // navigate("/");
            }
        });
    };

    return post ? (
        <div className="mt-30 mx-auto max-w-240">
            {isAuthor && (
                <div className="mb-2 md:mb-4 flex justify-end h-fit gap-2 lg:gap-4 mr-2">
                    <Link to={`/edit-post/${post.$id}`}>
                        <button
                            className="cursor-pointer bg-green-50 dark:bg-green-600 border-2 border-green-500 dark:border-green-600 rounded-md px-2 md:px-3 py-1 md:py-2"
                            title="Edit Post">
                            <SquarePen className="stroke-2 text-green-500 dark:text-green-50" />
                        </button>
                    </Link>
                    <button
                        className="bg-red-50 dark:bg-red-600 cursor-pointer border-2 border-red-600 dark:border-red-600 rounded-md px-2 md:px-3 py-1 md:py-2"
                        onClick={deletePost}
                        title="Delete Post">
                        <Trash2 className="stroke-2 text-red-600 dark:text-red-50" />
                    </button>
                </div>
            )}
            <div className="mx-2 sm:mx-auto max-w-240 flex justify-center m-auto mb-4 border dark:border-gray-400 rounded-xl p-2">
                <img
                    src={appwriteService.getFileView(post.featuredImage)}
                    alt={post.title}
                    className="rounded-xl w-full"
                />
            </div>
            <div className="w-full mb-6 flex flex-col gap-4 px-2 md:pl-4">
                <h1 className="text-3xl font-bold capitalize text-gray-800 dark:text-gray-100">
                    {post.title}
                </h1>
                <p className="text-base font-normal text-gray-600 dark:text-gray-200">
                    {/* Published by {post.userName} on&nbsp; */}
                    Published:&nbsp;
                    {localPublishedDate}
                </p>
                <div
                    className="w-full bg-white dark:bg-neutral-900 p-6 rounded-xl shadow
                text-gray-800 dark:text-gray-100">
                    {post.content ? parse(post.content) : ""}
                </div>
                {publishedDate !== updatedDate && (
                    <p className="text-base font-normal text-gray-600 dark:text-gray-200">
                        Last Updated:&nbsp;
                        {localUpdatedDate}
                    </p>
                )}
            </div>
        </div>
    ) : null;
}
