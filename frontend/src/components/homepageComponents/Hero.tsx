const Hero = () => {
  return (
    <section className="bg-light min-h-[80vh] flex items-center nav">
      <div className="mx-auto flex flex-col md:flex-row items-center justify-between gap-10 w-full sm:px-6 max-w-[1200px]">
        <div className="max-w-xl px-6 sm:px-0">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-midnight">
            Stop Applying, <br />
            <span className="text-indigo">Start Upskilling</span> then get
            hired!
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Join our community of learners and professionals to enhance your
            skills and land your dream job.
          </p>

          <div style={{ marginTop: 16 }} className="flex gap-4">
            <button
              style={{ paddingBlock: 8, paddingInline: 20 }}
              className="max-sm:text-sm bg-indigo text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
            >
              Get Started
            </button>
            <button
              style={{ paddingBlock: 8, paddingInline: 20 }}
              className="max-sm:text-sm border border-indigo text-indigo px-6 py-3 rounded-lg font-medium hover:bg-indigo/10 transition"
            >
              Learn More
            </button>
          </div>

          {/* Stats Section */}
          <div
            style={{ marginTop: 20 }}
            className="flex items-center gap-3 md:gap-5"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-midnight">130+</h2>
              <p className="text-gray-600 max-sm:text-sm">
                Individuals Waitlisted
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-midnight">30+</h2>
              <p className="text-gray-600 max-sm:text-sm">
                Companies Waitlisted
              </p>
            </div>
          </div>
        </div>

        <div className="w-full md:hidden lg:block lg:w-[450px]">
          <img
            src="./hero1.jpg"
            alt="hero illustration"
            className="w-full object-cover rounded-none md:rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
