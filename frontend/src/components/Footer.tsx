const Footer = () => {
  return (
    <footer
      className="w-full bg-midnight text-gray-300 nav"
      style={{ paddingTop: "50px", paddingBottom: "30px" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">Matchme.</h2>
            <p className="text-gray-400 text-sm mt-2">
              Stop applying. Start upskilling. Get hired.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition">
              About
            </a>
            <a href="#" className="hover:text-white transition">
              Courses
            </a>
            <a href="#" className="hover:text-white transition">
              Waitlist
            </a>
            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t border-gray-700 mt-8"
          style={{ marginTop: "30px" }}
        ></div>

        {/* Bottom Section */}
        <div
          className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500"
          style={{ marginTop: "20px" }}
        >
          <p>© {new Date().getFullYear()} Matchme. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-gray-300">
              Terms
            </a>
            <a href="#" className="hover:text-gray-300">
              Privacy
            </a>
            <a href="#" className="hover:text-gray-300">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
