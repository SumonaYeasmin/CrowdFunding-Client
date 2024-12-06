

const JoinCommunity = () => {
  return (
    <div className="bg-gradient-to-r from-purple-400 to-indigo-500 py-12 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold">Join Our Community</h2>
        <p className="mt-4 text-lg">
          Be a part of our growing community and make a real difference. Start your own campaign or support the ones you care about!
        </p>
        <div className="mt-8 flex justify-center">
          <button className="bg-white text-indigo-600 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-gray-100">
            Start a Campaign
          </button>
          <button className="ml-4 bg-indigo-800 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-900">
            Support a Cause
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinCommunity;
