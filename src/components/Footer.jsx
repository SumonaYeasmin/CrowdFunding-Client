const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        
        {/* About Section */}
        <div>
          <h2 className="text-lg md:text-2xl font-bold mb-4">About Crowdcube</h2>
          <p className="text-gray-400 text-base md:text-lg">
            Crowdcube is a crowdfunding platform where individuals and organizations can raise funds for their unique ideas, businesses, and causes.
          </p>
        </div>

        {/* Quick Links Section */}
        <div>
          <h2 className="text-lg md:text-2xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-blue-500 text-sm md:text-lg">Home</a></li>
            <li><a href="/campaigns" className="hover:text-blue-500 text-base md:text-lg">All Campaigns</a></li>
            <li><a href="/addCampaign" className="hover:text-blue-500 text-base md:text-lg">Add New Campaign</a></li>
            <li><a href="/myCampaign" className="hover:text-blue-500 text-base md:text-lg">My Campaigns</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-lg md:text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-400 text-base md:text-lg">Email: support@crowdcube.com</p>
          <p className="text-gray-400 text-base md:text-lg">Phone: +1 (555) 123-4567</p>
          <p className="text-gray-400 text-base md:text-lg">Address: 123 Crowdfunding St, Startup City</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center">
        <p className="text-gray-500 text-base md:text-lg">&copy; {new Date().getFullYear()} Crowdcube. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
