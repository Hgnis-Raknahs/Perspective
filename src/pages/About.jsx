export default function About() {
    return (
        <div className="w-full py-8 max-w-7xl mx-auto mt-20 px-4">
            <article className="max-w-4xl mx-auto">
                <main className="text-neutral-800 dark:text-neutral-200">
                    {/* Hero Section */}
                    <section className="mb-12">
                        <h1 className="text-[42px] font-bold">
                            About&nbsp;
                            <span className="text-soft-orange">Perspective</span>
                        </h1>
                        <div className="w-20 h-1 bg-soft-orange rounded mt-0 mb-4"></div>
                        <p className="text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed">
                            Welcome to&nbsp;
                            <span className="font-semibold">Perspective</span>, your premier destination for intelligent, in-depth content on technology, lifestyle, and ideas that matter. We believe that information should be more than just headlines—it should be an experience.
                        </p>
                    </section>

                    {/* Mission Section */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold">Our Mission</h2>
                        <div className="w-16 h-1 bg-soft-orange rounded mt-2 mb-4"></div>
                        <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed mb-4">We started Perspective with a simple yet powerful mission: to create a comprehensive digital hub where curious minds can find deep dives, fresh perspectives, and thought-provoking content across multiple disciplines.</p>
                        <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">Our goal is to bridge the gap between casual readers and expert knowledge, making complex topics accessible while maintaining integrity and authenticity in every piece we publish.</p>
                    </section>

                    {/* What We Offer */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold">What We Offer</h2>
                        <div className="w-16 h-1 bg-soft-orange rounded mt-2 mb-4"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-white dark:bg-neutral-900 rounded-lg">
                                <h3 className="text-xl font-semibold mb-3 text-brown-coffee dark:text-soft-orange">Quality Content</h3>
                                <p className="text-neutral-800 dark:text-neutral-300">Carefully researched and thoughtfully written articles that dive deep into topics that matter.</p>
                            </div>
                            <div className="p-6 bg-white dark:bg-neutral-900 rounded-lg">
                                <h3 className="text-xl font-semibold mb-3 text-brown-coffee dark:text-soft-orange">Community Driven</h3>
                                <p className="text-neutral-800 dark:text-neutral-300">A platform where readers and writers come together to share insights and perspectives.</p>
                            </div>
                            <div className="p-6 bg-white dark:bg-neutral-900 rounded-lg">
                                <h3 className="text-xl font-semibold mb-3 text-brown-coffee dark:text-soft-orange">Diverse Topics</h3>
                                <p className="text-neutral-800 dark:text-neutral-300">From technology and science to lifestyle and entertainment, we cover it all.</p>
                            </div>
                            <div className="p-6 bg-white dark:bg-neutral-900 rounded-lg">
                                <h3 className="text-xl font-semibold mb-3 text-brown-coffee dark:text-soft-orange">Latest Updates</h3>
                                <p className="text-neutral-800 dark:text-neutral-300">Stay informed with our timely articles about current events and trending topics.</p>
                            </div>
                        </div>
                    </section>

                    {/* Why Choose Us Section */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold mb-4">Why Choose Perspective?</h2>
                        <div className="w-16 h-1 bg-soft-orange rounded mb-6"></div>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-brown-coffee dark:bg-sandstone text-white rounded-full shrink-0 mt-1">✓</span>
                                <span className="text-neutral-800 dark:text-neutral-300">
                                    <strong>Expert Writers:</strong> Our contributors are experts and thought leaders in their fields.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-brown-coffee dark:bg-sandstone text-white rounded-full shrink-0 mt-1">✓</span>
                                <span className="text-neutral-800 dark:text-neutral-300">
                                    <strong>Original Research:</strong> We publish original insights and unique perspectives you won't find elsewhere.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-brown-coffee dark:bg-sandstone text-white rounded-full shrink-0 mt-1">✓</span>
                                <span className="text-neutral-800 dark:text-neutral-300">
                                    <strong>Fact-Checked:</strong> Every article undergoes rigorous fact-checking before publication.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-brown-coffee dark:bg-sandstone text-white rounded-full shrink-0 mt-1">✓</span>
                                <span className="text-neutral-800 dark:text-neutral-300">
                                    <strong>User-Friendly:</strong> Clean, intuitive interface designed for best reading experience.
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Call to Action */}
                    {/* <section className="bg-linear-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 rounded-lg p-8 text-white text-center">
                        <h2 className="text-3xl font-bold mb-4">
                            Join Our Community
                        </h2>
                        <p className="text-lg mb-6 text-blue-50">
                            Start exploring amazing content today and become
                            part of a community that values knowledge and
                            creativity.
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <button className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                                Read Posts
                            </button>
                            <button className="px-6 py-2 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition">
                                Get In Touch
                            </button>
                        </div>
                    </section> */}
                </main>
            </article>
        </div>
    );
}
