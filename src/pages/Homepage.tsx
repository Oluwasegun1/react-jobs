import React from "react";
import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import JobsListing from "../components/JobsListing";
import ViewAllJobs from "../components/ViewAllJobs";

const Homepage: React.FC = () => {
  return (
    <>
      <Hero />
      <HomeCards />
      <JobsListing isHome />
      <ViewAllJobs />
    </>
  );
};

export default Homepage;
