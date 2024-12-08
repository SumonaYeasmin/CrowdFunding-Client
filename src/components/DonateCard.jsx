import React from 'react';

const DonateCard = ({ donation }) => {
    const { amount, campaignType, deadline, imgUrl, description, title, name, email } = donation;

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-xl">
            {/* Image Section */}
            <div className="h-52">
                <img
                    src={imgUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content Section */}
            <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
                <p className="text-gray-600 mb-2">
                    <strong>Type:</strong> {campaignType}
                </p>
                <p className="text-gray-600 mb-2">
                    <strong>Minimum Donation:</strong> ${amount}
                </p>
                <p className="text-gray-600 mb-2">
                    <strong>Deadline:</strong> {deadline}
                </p>
                <p className="text-gray-600 mb-4">
                    <strong>Description:</strong> {description}
                </p>
            </div>
                {/* Action Button */}
                <div className=" border-t-2 py-1 bg-gray-50">
                    <p className='text-center'>{name}</p>
                    <p className='text-center'>{email}</p>
                </div>
        </div>
    );
};

export default DonateCard;
