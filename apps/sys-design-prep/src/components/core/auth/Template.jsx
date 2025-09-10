import { useSelector } from "react-redux";
import { LoginForm, SignupForm } from "@imagination/common";
import { useLocation } from "react-router-dom";

import { Users, Shield, Zap, CheckCircle } from "lucide-react";
import ForgotForm from "./ForgotForm";

// Reusable Feature component
const Feature = ({ icon: Icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
      <Icon className="h-6 w-6 text-emerald-600" />
    </div>
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const Template = ({ formType = "login" }) => {
  const location = useLocation();
  const renderForm = () => {
    switch (formType) {
      case "login":
        return <LoginForm configFileName="sysDesignPrepConfig.json" />;
      case "signup":
        return <SignupForm configFileName="sysDesignPrepConfig.json" />;
      case "forgot":
        return <ForgotForm configFileName="sysDesignPrepConfig.json" />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      <div className="flex py-12 lg:py-16 space-y-0 lg:space-y-0 lg:space-x-6">
        {/* Left Column: Features & Info */}
        <div className="hidden lg:flex lg:w-2/3 relative p-8 flex-col">
          <div className="max-w-2xl">
            <div className="mb-8">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Start your{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  learning journey
                </span>
              </h1>
              <div className="flex items-center text-gray-600 mb-8">
                <CheckCircle className="h-5 w-5 text-emerald-500 mr-2" />
                <span>No credit card required</span>
              </div>
            </div>

            {/* Features data */}
            {(() => {
              const features = [
                {
                  icon: Users,
                  title: "Join unlimited learners",
                  description:
                    "Connect with thousands of developers preparing for system design interviews. Share knowledge and grow together.",
                },
                {
                  icon: Zap,
                  title: "Real-time progress tracking",
                  description:
                    "Get detailed insights on your learning progress and identify areas for improvement with our analytics dashboard.",
                },
                {
                  icon: Shield,
                  title: "Industry-grade security",
                  description:
                    "Your learning data is protected with enterprise-level security. Focus on learning while we handle the rest.",
                },
              ];
              return (
                <div className="space-y-8">
                  {features.map((feature, idx) => (
                    <Feature key={feature.title} {...feature} />
                  ))}
                </div>
              );
            })()}
          </div>
        </div>

        {/* Right Column: Sign-Up Form */}
        <div className="w-full lg:w-1/3 p-8 bg-white/40 backdrop-blur-lg border rounded-2xl border-slate-200/50">
          {renderForm()}
        </div>
      </div>
    </div>
  );
};

export default Template;
