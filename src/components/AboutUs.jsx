

const AboutUs = () => {
    return (
        <div className="">
            <div className="max-w-7xl mx-auto my-16 ">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        About Us
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Our crowdfunding platform helps you turn your dreams into reality.
                        Join us and make an impact today!
                    </p>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
                        <h3 className="text-lg font-bold text-gray-800">Our Mission</h3>
                        <p className="mt-2 text-gray-600">
                            To empower people worldwide by enabling them to raise funds for
                            their causes.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
                        <h3 className="text-lg font-bold text-gray-800">Our Vision</h3>
                        <p className="mt-2 text-gray-600">
                            A world where everyone has the resources to make their dreams a
                            reality.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
                        <h3 className="text-lg font-bold text-gray-800">Join Us</h3>
                        <p className="mt-2 text-gray-600">
                            Be a part of a growing community that believes in the power of
                            collective efforts.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AboutUs;