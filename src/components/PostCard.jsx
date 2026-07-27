import { Link } from "react-router";
import appwriteService from "../appwrite/config";

// export default function PostCard({ $id, title, featuredImage, userName }) {
export default function PostCard(props) {
    const { $id, title, featuredImage } = props.post;
    const userName = props?.userName;
    return (
        <Link to={`/post/${$id}`}>
            <div className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-500 rounded-xl p-4 group-hover:scale-105 duration-500 flex flex-col gap-5 group">
                <div className="justify-center mb-4 ">
                    <img
                        src={appwriteService.getFileView(featuredImage)}
                        alt={title}
                        className="rounded-xl w-100 h-65 object-cover"
                    />
                </div>
                <h2 className="pl-2 text-xl font-bold text-gray-900 dark:text-gray-100 capitalize group-hover:text-background2">
                    {title}
                </h2>
                <div className="pl-2 inline-flex gap-4">
                    <div className="size-8 rounded-full bg-yellow-100 border text-yellow-700 flex justify-center items-center text-sm font-semibold">
                        {userName?.charAt(0).toUpperCase()}
                    </div>
                    <span className="capitalize my-auto text-base font-medium text-gray-500 dark:text-gray-300">
                        {userName}
                    </span>
                </div>
            </div>
        </Link>
    );
}
