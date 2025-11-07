import {
  UserPlus,
  Compass,
  BrainCircuit,
  Hammer,
  Briefcase,
} from "lucide-react";

const steps = [
  {
    icon: <UserPlus className="w-8 h-8 text-indigo-600" />,
    title: "Sign Up & Join",
    desc: "Create your account and become part of a community committed to real growth and real results.",
  },
  {
    icon: <Compass className="w-8 h-8 text-indigo-600" />,
    title: "Pick a Career Path",
    desc: "Choose your path — Tech, Business, or Finance. No more confusion or random tutorials, just a clear roadmap.",
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-indigo-600" />,
    title: "AI Creates Your Course",
    desc: "Our AI generates a personalized course based on your goals, or pick a curated premade path — updated & practical.",
  },
  {
    icon: <Hammer className="w-8 h-8 text-indigo-600" />,
    title: "Put in the Work",
    desc: "Learn by building projects, tackling challenges, tracking progress, and receiving mentor + AI guidance.",
  },
  {
    icon: <Briefcase className="w-8 h-8 text-indigo-600" />,
    title: "Get Hired",
    desc: "We help you build your portfolio, optimize your CV, prepare for interviews, and connect you with hiring companies.",
  },
];

const HowItWorks = () => {
  return (
    <section
      className="w-full bg-gray-50 nav"
      style={{ paddingTop: "70px", paddingBottom: "70px" }} // inline padding
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Section */}
        <div
          className="text-left"
          style={{ marginBottom: "50px" }} // inline margin
        >
          <h3 className="text-3xl font-bold text-indigo-700">Our Process</h3>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            A simple and structured approach to go from beginner to professional.
            All you need is consistency and the willingness to grow.
          </p>
        </div>

        {/* Steps Section */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
              style={{ padding: "24px", margin: "auto" }} 
            >
              {/* Icon Wrapper */}
              <div
                className="flex items-center justify-center bg-indigo-100 rounded-full"
                style={{ width: "60px", height: "60px", marginBottom: "16px" }}
              >
                {step.icon}
              </div>

              {/* Title */}
              <h4 className="text-lg font-semibold text-gray-800">
                {step.title}
              </h4>

              {/* Description */}
              <p className="text-gray-600 mt-2" style={{ lineHeight: "1.6" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
