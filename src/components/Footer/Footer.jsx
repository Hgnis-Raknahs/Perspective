import { Link } from "react-router";
import { Logo } from "../index";

export default function Footer() {
    // return (
    //     <section className="bg-background2 dark:bg-neutral-900 ">
    //         <div className="mx-auto mt-4 mb-10 flex w-full flex-col gap-20 md:w-11/12 lg:w-11/12 xl:w-9/12 2xl:w-8/12 ">
    //             <div className="flex flex-wrap">
    //                 <div className="w-full p-6 md:w-1/2 lg:w-5/12">
    //                     <div className="flex h-full flex-col justify-between">
    //                         <div className="mb-4 inline-flex items-center">
    //                             <Logo className="text-3xl" />
    //                         </div>
    //                         <div>
    //                             <p className="text-sm text-gray-800">
    //                                 &copy; Copyright 2026 Megablog. All rights
    //                                 reserved.
    //                             </p>
    //                         </div>
    //                     </div>
    //                 </div>
    //                 <div className="w-full p-6 md:w-1/2 lg:w-2/12">
    //                     <div className="h-full">
    //                         <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
    //                             Company
    //                         </h3>
    //                         <ul>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Features
    //                                 </Link>
    //                             </li>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Pricing
    //                                 </Link>
    //                             </li>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Affiliate Program
    //                                 </Link>
    //                             </li>
    //                             <li>
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Press Kit
    //                                 </Link>
    //                             </li>
    //                         </ul>
    //                     </div>
    //                 </div>
    //                 <div className="w-full p-6 md:w-1/2 lg:w-2/12">
    //                     <div className="h-full">
    //                         <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
    //                             Support
    //                         </h3>
    //                         <ul>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Account
    //                                 </Link>
    //                             </li>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Help
    //                                 </Link>
    //                             </li>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Contact Us
    //                                 </Link>
    //                             </li>
    //                             <li>
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Customer Support
    //                                 </Link>
    //                             </li>
    //                         </ul>
    //                     </div>
    //                 </div>
    //                 <div className="w-full p-6 md:w-1/2 lg:w-3/12">
    //                     <div className="h-full">
    //                         <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
    //                             Legals
    //                         </h3>
    //                         <ul>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Terms &amp; Conditions
    //                                 </Link>
    //                             </li>
    //                             <li className="mb-4">
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Privacy Policy
    //                                 </Link>
    //                             </li>
    //                             <li>
    //                                 <Link
    //                                     className="text-base font-medium text-gray-900 hover:text-gray-700"
    //                                     to="/">
    //                                     Licensing
    //                                 </Link>
    //                             </li>
    //                         </ul>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </section>
    // );

    return (
        <section className="bg-background dark:bg-background2 border-t-2 border-gray-200 dark:border-vanilla-cream w-full text-gray-900 dark:text-neutral-200 mt-auto">
            <div className="mx-auto mt-4 mb-10 flex w-full flex-col gap-14 md:w-11/12 lg:w-11/12 xl:w-9/12 2xl:w-8/12">
                <div className="p-6 md:w-1/2 lg:w-5/12">
                    <div className="mb-4 inline-flex items-center">
                        <Logo className="text-3xl font-semibold" />
                    </div>
                    <p className="font-normal text-sm duration-1000">Share your thoughts, stories, and ideas with the world. Create beautiful blog posts with our powerful editor.</p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-0 md:justify-between *:duration-1000">
                    <p className="text-sm px-6 font-normal">&copy; Copyright 2026 Megablog. All rights reserved.</p>
                    <p className="text-sm font-normal">
                        Developed by &nbsp;
                        <span className="font-medium">Shankar Singh</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
