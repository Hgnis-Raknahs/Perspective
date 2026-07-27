import { useEffect, useState } from "react";
import { PostForm } from "../components/index";
import appwriteService from "../appwrite/config";
import { useNavigate, useParams } from "react-router";

export default function EditPost() {
    const [post, setPosts] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post);
                }
            });
        } else {
            navigate("/");
        }
    }, [slug, navigate]);
    return post ? (
        <div className="w-full max-w-7xl mx-auto my-10 px-1 sm:px-2 lg:px-4">
            <PostForm post={post} />
        </div>
    ) : null;
}
