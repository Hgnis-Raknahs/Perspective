import { Link } from "react-router";
import Box from "../components/Box";
import { SquarePen, Image as image, ShieldCheck, Infinity as infinity, Zap, MonitorSmartphone } from "lucide-react";
import { useSelector } from "react-redux";

export default function LandingPage() {
    const loginStatus = useSelector((state) => state?.auth?.status);
    const boxes = [
        {
            id: 0,
            iconName: SquarePen,
            title: "Rich Text Editor",
            description: "Craft your stories with our refined, distraction-free editor designed for fluid expression.",
        },
        {
            id: 1,
            iconName: image,
            title: "Image Management",
            description: "Seamlessly upload and organize high-resolution featured images with secure cloud storage.",
        },
        {
            id: 2,
            iconName: ShieldCheck,
            title: "Secure Authentication",
            description: "State-of-the-art security powered by Appwrite, keep your creative space protected.",
        },
        {
            id: 3,
            iconName: infinity,
            title: "No Limits",
            description: "Upload you posts consistently, no hassle of ran out of storage.",
        },
        {
            id: 4,
            iconName: Zap,
            title: "Lightning Fast",
            description: "Upload your posts fast and furious.",
        },
        {
            id: 5,
            iconName: MonitorSmartphone,
            title: "Fully Responsive",
            description: "Cross platform, use it on almost in any device.",
        },
    ];
    return (
        <article>
            <main className="mx-auto pt-40 md:pt-32 pb-10 md:pb-24 lg:pt-50 w-full md:w-11/12 lg:w-9/12 xl:w-8/12 2xl:w-7/12">
                <h1 className="mx-3 text-center text-[44px] leading-12 font-semibold sm:mx-auto sm:text-6xl sm:leading-none md:text-7xl lg:text-[84px] xl:text-[92px] 2xl:text-8xl *:duration-1000">
                    <p className="text-neutral-800 dark:text-neutral-200">
                        Your <span className="text-soft-orange dark:text-soft-orange/92 italic">Perspective</span>
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200">Our Platform.</p>
                </h1>
                <div className="bg-soft-orange mx-auto my-4 h-0.5 w-11/12 sm:w-10/12 md:w-9/12 lg:w-full"></div>
                <p className="mx-4 text-center text-base font-normal text-neutral-800 sm:mx-auto sm:w-11/12 sm:text-lg md:w-9/12 md:text-xl lg:w-full xl:text-[22px] dark:text-neutral-400 duration-1000">Perspective is the digital canvas for the modern thinker like you. We provide the refined, distraction-free zone where you can shape your ideas into a masterpiece that stays true to your vision.</p>
                {/* make links and button resuable */}
                <div className="pt-10 md:pt-20 flex flex-col items-center justify-center gap-5 md:gap-10 font-medium md:flex-row">
                    <Link to={loginStatus ? "/all-posts" : "/signup"}>
                        <button
                            className="bg-soft-orange dark:bg-golden-chestnut group flex w-fit cursor-pointer items-center gap-2 rounded-lg pl-4 pr-6 py-2 md:py-4 text-base
                             text-white dark:text-neutral-200 transition-all duration-300 md:text-xl md:hover:-translate-y-2 shadow-lg">
                            <svg
                                xmlns="http://w3.org"
                                className="hidden size-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                            <span>{loginStatus ? "Explore Posts" : "Join the Community"}</span>
                        </button>
                    </Link>

                    <Link to={loginStatus ? "/add-post" : "/login"}>
                        <button className="group flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-neutral-900 px-8 py-3 text-base text-neutral-50 transition-all duration-300 hover:bg-neutral-950 md:text-lg md:hover:-translate-y-2 dark:bg-neutral-100 dark:text-neutral-800 dark:hover:bg-neutral-200 shadow-lg">
                            <span className="duration-1000">{loginStatus ? "Start new Post" : "Joined, Start Writing"}</span>
                            <svg
                                xmlns="http://w3.org"
                                className="hidden size-5 transition-transform duration-300 group-hover:translate-x-1 md:block dark:group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                        </button>
                    </Link>
                </div>
            </main>

            <section className="mx-auto mb-10 py-18 sm:py-24 flex w-full flex-col gap-20 md:w-11/12 lg:w-11/12 xl:w-9/12 2xl:w-8/12 box-border">
                <div className="mx-auto w-fit">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-800 dark:text-neutral-200 duration-1000">What we offer</h2>
                    <div className="bg-soft-orange dark:bg-golden-chestnut mx-auto my-4 h-1 w-11/12 rounded"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mx-3 sm:mx-10 md:mx-0">
                    {boxes.map((box) => (
                        <Box
                            key={box.id}
                            box={box}
                        />
                    ))}
                </div>
            </section>
        </article>
    );
}
