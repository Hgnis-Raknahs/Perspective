import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        getValues,
        formState: { isSubmitting },
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || null,
            status: post?.status || "Active",
        },
        // mode: "onChange",
    });

    const watchPostTitle = watch("title");
    const watchPostImage = watch("image");

    const navigate = useNavigate();
    const userData = useSelector((state) => state?.auth?.userData);

    const submit = async (data) => {
        // update post
        try {
            if (post) {
                const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;
                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : undefined,
                });
                if (dbPost) {
                    if (file) {
                        appwriteService.deleteFile(post.featuredImage);
                    }
                    navigate(`/post/${dbPost.$id}`);
                }
            } else {
                // submit post
                // todo: improve code inside file variable
                const file = await appwriteService.uploadFile(data.image[0]);
                if (file) {
                    const fileId = file.$id;
                    data.featuredImage = fileId;
                    const dbPost = await appwriteService.createPost({
                        ...data,
                        userId: userData.$id,
                    });
                    if (dbPost) {
                        navigate(`/post/${dbPost.$id}`);
                    }
                }
            }
        } catch (e) {
            console.error(e);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string") {
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        }
        return "";
    }, []);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), {
                    shouldValidate: true,
                });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form
            onSubmit={handleSubmit(submit)}
            // onSubmit={handleSubmit(submit, onError)}
            className="flex lg:flex-row flex-col">
            <section className=" w-full lg:w-2/3 p-3 lg:p-6 bg-orange-100 dark:bg-neutral-900 rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl flex flex-col gap-3">
                {/* title */}
                <Input
                    label="Title"
                    placeholder="Title"
                    // className="placeholder:text-base placeholder:font-medium"
                    {...register("title", { required: true })}
                />
                {/* slug */}
                <Input
                    label="Slug"
                    // className="placeholder:text-base placeholder:font-medium"
                    placeholder="Slug"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), {
                            shouldValidate: true,
                        });
                    }}
                />
                {/* editor */}
                <RTE
                    label="Content"
                    name="content"
                    control={control}
                    defaultValue={getValues("content")}
                />
            </section>
            <section className="w-full lg:w-1/3 p-6 bg-orange-100 dark:bg-neutral-900 rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl flex flex-col gap-3">
                <Input
                    label="Featured Image"
                    type="file"
                    className="file:rounded-2xl file:px-4 file:py-1 file:bg-orange-300 file:text-base file:font-medium file:cursor-pointer file:mr-3 dark:file:bg-neutral-900 dark:file:text-neutral-300 hover:file:scale-97 file:duration-150"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="rounded-xl"
                        />
                    </div>
                )}
                <Select
                    options={["Active", "Inactive"]}
                    label="Status"
                    {...register("status", { required: true })}
                />
                <Button
                    type="submit"
                    className="w-full active:scale-98 disabled:scale-100 cursor-pointer bg-soft-orange text-white text-base mt-6 dark:bg-neutral-900 dark:text-white dark:border dark:border-white"
                    disabled={!watchPostTitle || watchPostImage?.length === 0 || isSubmitting}>
                    {post ? (isSubmitting ? "Updating..." : "Update") : isSubmitting ? "Submitting..." : "Submit"}
                </Button>
            </section>
        </form>
    );
}
