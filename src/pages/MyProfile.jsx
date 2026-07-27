import { CircleCheck, CircleUserRound, CircleX, Info } from "lucide-react";
import { useSelector } from "react-redux";

export default function MyProfile() {
    const userData = useSelector((state) => state.auth?.userData);
    const options = { year: "numeric", month: "long", day: "numeric" };
    const accountCreationDate = userData?.$createdAt;
    const localAccountCreationDate = new Date(accountCreationDate);
    const accountUpdatedDate = userData?.$updatedAt;
    const localAccountUpdatedDate = new Date(accountUpdatedDate);

    return (
        <article className="w-full max-w-5xl mx-auto mt-30 mb-15 sm:mb-0 px-2 md:px-4 lg:px-10 xl:px-2 flex flex-col gap-10">
            <section className="rounded-2xl h-fit overflow-clip w-full relative shadow-lg">
                <div className="absolute size-30 top-20 left-12 rounded-xl p-1 bg-seashell dark:bg-neutral-900">
                    <div className="bg-neutral-800 dark:bg-vanilla-cream w-full h-full rounded-lg text-6xl font-medium flex justify-center items-center text-orange-300 dark:text-neutral-800">{userData?.name?.charAt(0).toUpperCase()}</div>
                </div>
                <div className="h-35 bg-neutral-800 dark:bg-vanilla-cream w-full"></div>
                <div className="w-full h-fit bg-seashell dark:bg-neutral-900 flex flex-col md:flex-row justify-between md:items-center pt-20 px-12 pb-10 gap-2">
                    <div className="w-full md:w-1/2 flex flex-col gap-1">
                        <p className="w-full text-3xl font-semibold text-gray-800 dark:text-gray-100 capitalize text-ellipsis">{userData?.name}</p>
                        <p className="text-lg font-medium text-gray-500 dark:text-gray-300">{userData?.email}</p>
                    </div>
                    <p className="w-fit text-base font-medium text-gray-600 dark:text-gray-300">
                        Member since&nbsp;
                        {localAccountCreationDate.toLocaleDateString("en-in", options)}
                    </p>
                </div>
            </section>
            <section className="w-full flex flex-col md:flex-row gap-10 md:gap-4 *:shadow-lg">
                <div className="w-full md:w-6/12 bg-seashell dark:bg-neutral-900 p-7 rounded-xl flex flex-col gap-4">
                    <div className="flex gap-4 items-center">
                        <CircleUserRound className="stroke-orange-600 dark:stroke-orange-500" />
                        <span className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Account Information</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">User Name</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{userData?.name}</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Email</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{userData?.email}</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Phone Number</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{userData?.phone ? userData?.phone : "Not Provided"}</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">User ID</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{userData?.$id}</p>
                        </div>
                    </div>
                </div>
                <div className="w-full md:w-6/12 bg-seashell dark:bg-neutral-900 p-7 rounded-xl flex flex-col gap-4">
                    <div className="flex gap-4 items-center">
                        <Info className="stroke-orange-600 dark:stroke-orange-500" />
                        <span className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Account Status</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Email Verification</p>
                            <p className="text-sm font-semibold">
                                {userData?.emailVerification ? (
                                    <span className="flex flex-row bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-100 w-fit rounded-2xl gap-2 items-center">
                                        <CircleCheck className="size-4" />
                                        Verified
                                    </span>
                                ) : (
                                    <span className="flex flex-row px-2 py-1 bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-100 w-fit rounded-2xl gap-2 items-center">
                                        <CircleX className="size-4" />
                                        Not Verified
                                    </span>
                                )}
                            </p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Phone Verification</p>
                            <p className="text-sm font-semibold">
                                {userData?.phoneVerification ? (
                                    <span className="flex flex-row bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-100 w-fit rounded-2xl gap-2 items-center">
                                        <CircleCheck className="size-4" />
                                        Verified
                                    </span>
                                ) : (
                                    <span className="flex flex-row px-2 py-1 bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-100 w-fit rounded-2xl gap-2 items-center">
                                        <CircleX className="size-4" />
                                        Not Verified
                                    </span>
                                )}
                            </p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Account Created</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{localAccountCreationDate.toLocaleDateString("en-in", options)}</p>
                        </div>
                        <div>
                            <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Account Updated</p>
                            <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{localAccountUpdatedDate.toLocaleDateString("en-in", options)}</p>
                        </div>
                    </div>
                </div>
            </section>
        </article>
    );
}
