import React from "react";
import Header from "../components/Header.jsx";
import TrainersSection from "../components/landing/TrainersSection.jsx";
import GroupsSection from "../components/landing/ProgramsSection.jsx";
import BeastSection from "../components/landing/BeastSection.jsx";
import Footer from "../components/Footer.jsx";

const Landing = (props) => (
  <React.Fragment>
    <TrainersSection />
    <BeastSection />
    <GroupsSection /> 
    </React.Fragment>
);

export default Landing;
