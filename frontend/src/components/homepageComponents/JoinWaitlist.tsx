const JoinWaitlist = () => {
  return (
    <section
      className="w-full bg-white nav"
      style={{ paddingTop: "70px", paddingBottom: "70px" }}
    >
      <div className="mx-auto text-center md:text-left flex flex-col md:flex-row justify-between gap-8">
       <div className="flex-1">
         {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Join the Waitlist
        </h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto text-sm md:text-base">
          Be the first to access the platform when we launch. No spam — just priority access and exclusive updates.
        </p>

       </div>
        {/* Form Box */}
        <div
          className="mt-10 bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm rounded-xl flex-1"
          style={{ padding: "30px 20px" }}
        >
          <form className="flex flex-col sm:flex-row items-center gap-4 w-full">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full flex-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
              style={{ padding: "12px 16px" }}
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 active:scale-95 transition"
              style={{ padding: "12px 28px" }}
            >
              Join Waitlist
            </button>
          </form>

          {/* Small Note */}
          <p className="text-gray-400 text-xs md:text-sm mt-4">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default JoinWaitlist;
