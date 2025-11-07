import {
  Brain,
  Rocket,
  GraduationCap,
  Briefcase,
  TargetIcon,
} from "lucide-react";


const servicesData = [
  {
    icon: <Brain className="text-indigo" size={36} />,
    title: "AI-Powered Learning",
    desc: "Smart courses tailored to your level, speed, and career path.",
  },
  {
    icon: <GraduationCap className="text-indigo" size={36} />,
    title: "Real Mentorship",
    desc: "Not just videos – real humans and AI to guide and keep you accountable.",
  },
  {
    icon: <Rocket className="text-indigo" size={36} />,
    title: "Hands-on Projects",
    desc: "Industry-level projects you can showcase to recruiters immediately.",
  },
  {
    icon: <Briefcase className="text-indigo" size={36} />,
    title: "Job Matching",
    desc: "We match you with real jobs and internships, not just certificates.",
  },
];

const Services = () => {
  return (
    <>
      {/* Services Section (Unchanged) */}
      <div className="bg-white w-full" style={{ padding: "80px 0" }}>
        <div
          className="mx-auto nav"
          style={{
            width: "90%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 10px",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <span
              className="inline-flex items-center text-sm font-semibold text-white bg-indigo rounded-full shadow-lg"
              style={{ padding: "6px 16px", marginBottom: "18px" }}
            >
              <TargetIcon size={16} className="mr-2" />
              Why We're Different
            </span>

            <h2
              className="text-3xl md:text-4xl font-bold text-midnight"
              style={{ marginBottom: "12px" }}
            >
              Generic Courses Are Dead.
            </h2>

            <p className="text-gray-600 max-w-xl">
              We don’t give you endless tutorials. We help you build real
              skills, real projects, and get real jobs.
            </p>
          </div>

          <div style={{ marginTop: "50px" }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 place-items-center">
              {servicesData.map((service, index) => (
                 <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
              style={{ padding: "24px", margin: "auto" }} 
            >
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-midnight">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-base mt-2">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

     
      <section
        className="bg-[#F9FAFB] w-full"
        style={{ padding: "60px 0 80px" }} 
      >
        <div
          className="w-[90%] max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between lg:gap-20 xl:gap-70"
          style={{ margin: "0 auto", padding: "0 10px" }}
        >
          {/* Left Content (Text) */}
          <div 
            className="w-full lg:w-1/2" 
            style={{ textAlign: 'left', paddingBottom: '30px' }} 
          >
            <h3 
              className="text-3xl md:text-4xl font-bold text-midnight mb-4 md:mb-6 leading-tight"
            >
              At least 50% of African Students Focus on the
              <span className="text-indigo"> Wrong Skills</span>
            </h3>
            <p className="text-gray-600 text-base md:text-lg max-w-xl mx-auto">
              Most learners study outdated theory or random tutorials that don’t
              lead to real jobs.
              <br />
              <span className="text-midnight font-semibold block mt-3">
                We’re here to fix that with AI, mentorship, and real-world experience.
              </span>
            </p>
          </div>

          {/* Right Illustration */}
          <div 
            className="w-full md:w-1/2 flex justify-center"
          >
            <img
              src='./stat-illustration1.jpg'
              alt="Education Problem Illustration"
              className="w-full max-w-xs md:max-w-xl lg:max-w-md rounded-xl shadow-xl"
              style={{ margin: 0, padding: 0 }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;