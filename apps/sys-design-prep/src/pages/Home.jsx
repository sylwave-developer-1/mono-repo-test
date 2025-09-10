import { Hero, Stats, Features, Testimonials } from "@imagination/common";
import React, { useEffect, useState } from "react";
import { loadAppConfig } from "@imagination/common";
import Footer from "../components/common/Footer.jsx";

export default function Home() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const appConfig = await loadAppConfig('sysDesignPrepConfig.json');
        setConfig(appConfig);
      } catch (error) {
        console.error('Failed to load config:', error);
      }
    };
    loadConfig();
  }, []);

  if (!config) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Hero config={config} />
      <Stats config={config} />
      <Features config={config} />
      <Testimonials config={config} />
      <Footer />
    </div>
  );
}
