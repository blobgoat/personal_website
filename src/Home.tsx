//import { TabListWrapper } from "./utils/tab";

import { BottomInfoCard, RegularInfoCard, TopInfoCard } from "./components/infocard";
import { homeBio } from "./components/utils";
import React from "react";

// stagger helper: style={stagger(n)} delays a .anim-fade-up element by n steps
const stagger = (n: number) => ({ "--delay": `${n * 90}ms` } as React.CSSProperties);

interface HomeProps {
  setCurrentPage: (page: string) => void;
  setPageToCoding: (setCurrentPage: (page: string) => void) => void;
  setPageToResearch: (setCurrentPage: (page: string) => void) => void;
  setPageToDesign: (setCurrentPage: (page: string) => void) => void;
  setPageToGameDesign: (setCurrentPage: (page: string) => void) => void;
  setPageToHome: (setCurrentPage: (page: string) => void) => void;
}

function Home({
  setCurrentPage,
  setPageToCoding,
  setPageToResearch,
  setPageToDesign,
  setPageToGameDesign,
  setPageToHome,
}: HomeProps) {
  return (
    <PortfolioMock
      setCurrentPage={setCurrentPage}
      setPageToCoding={setPageToCoding}
      setPageToResearch={setPageToResearch}
      setPageToDesign={setPageToDesign}
      setPageToGameDesign={setPageToGameDesign}
      setPageToHome={setPageToHome}
    />
  );
}


// ---- Small building blocks ----


// const SectionTitle = ({ children }: { children: React.ReactNode }) => (
//   <h3 className={SUBHEADING}>{children}</h3>
// );


const leadingValue: string = "leading-8"; // Define leading as a variable for easy editing
// Main container that groups all the big grey cards together
const MainPanel = ({ setCurrentPage, setPageToCoding, setPageToResearch, setPageToDesign, setPageToGameDesign }: { setCurrentPage: (page: string) => void, setPageToCoding: (setCurrentPage: (page: string) => void) => void, setPageToResearch: (setCurrentPage: (page: string) => void) => void, setPageToDesign: (setCurrentPage: (page: string) => void) => void, setPageToGameDesign: (setCurrentPage: (page: string) => void) => void, setPageToHome: (setCurrentPage: (page: string) => void) => void }) => (


  <div className="flex flex-col bg-[#D9D9D9] rounded-2xl text-[20px] leading-[100%]">
    <div className="anim-fade-up" style={stagger(2)}>
    <TopInfoCard title="Coding:" handleClick={() => setPageToCoding(setCurrentPage)}>
      <ul className={`list-disc pl-6 ${leadingValue}`}>
        <li>Explore My Open Source Coding Projects!</li>
      </ul>
    </TopInfoCard>
    </div>

    <div className="anim-fade-up" style={stagger(3)}>
    <RegularInfoCard
      title="Research:"
      handleClick={() => setPageToResearch(setCurrentPage)}
    >
      <ul className={`list-disc pl-6 space-y-1 ${leadingValue}`}>
        <li>
          Gamification
          <ul className={`list-disc pl-6 space-y-0.5 ${leadingValue}`}>
            <li>User Interviews</li>
            <li>Big 5 Personality Test</li>
            <li>Multicultural Psychology</li>
          </ul>
        </li>
        <li>
          Sociological Forces around LLMs
          <ul className={`list-disc pl-6 space-y-0.5 ${leadingValue}`}>
            <li>Literature Review</li>
            <li>Historical Analysis</li>
          </ul>
        </li>
        <li>
          Using CNNs to Predict Gene Expression of Lung Tumors
          <ul className={`list-disc pl-6 space-y-0.5 ${leadingValue}`}>
            <li>Deep Learning</li>
            <li>Computer Vision</li>
            <li>Biocomputation</li>
          </ul>
        </li>
      </ul>
    </RegularInfoCard>
    </div>

    <div className="anim-fade-up" style={stagger(4)}>
    <RegularInfoCard title="Designer:" handleClick={() => setPageToDesign(setCurrentPage)}>
      <ul className={`list-disc pl-6 ${leadingValue}`}>
        <li>Figma Prototyping</li>
        <li>Graphic Design Portfolio</li>
        <li>Posters and Presentations</li>
      </ul>
    </RegularInfoCard>
    </div>

    <div className="anim-fade-up" style={stagger(5)}>
    <BottomInfoCard title="Game Design:" handleClick={() => setPageToGameDesign(setCurrentPage)}>
      <ul className={`list-disc pl-6 ${leadingValue}`}>
        <li>Unyeilding Flapjack</li>
        <li>UX design</li>
        <li>VR Game Development</li>
      </ul>
    </BottomInfoCard>
    </div>
  </div>
);

function PortfolioMock({ setCurrentPage, setPageToCoding, setPageToResearch, setPageToDesign, setPageToGameDesign, setPageToHome }: { setCurrentPage: (page: string) => void, setPageToCoding: (setCurrentPage: (page: string) => void) => void, setPageToResearch: (setCurrentPage: (page: string) => void) => void, setPageToDesign: (setCurrentPage: (page: string) => void) => void, setPageToGameDesign: (setCurrentPage: (page: string) => void) => void, setPageToHome: (setCurrentPage: (page: string) => void) => void }) {
  return (
    <div className="text-gray-900">

      {/* Portrait */}
      {imageAndBio()}
      {/* Body */}
      <main className="max-w-4xl mx-auto px-4 pb-2 pt-1 md:pt-2">


        {/* Big grey box container (separate component) */}
        <div>
          <MainPanel setCurrentPage={setCurrentPage} setPageToCoding={setPageToCoding} setPageToResearch={setPageToResearch} setPageToDesign={setPageToDesign} setPageToGameDesign={setPageToGameDesign} setPageToHome={setPageToHome} />
        </div>
      </main>
    </div>
  );
}

/**
 * image and bio section at the top of home
 * @returns JSX.Element
 */
const imageAndBio = () => (
  <div className="flex justify-center bg-white">

    {/* need to add a row */}
    <div className="flex flex-col items-center gap-6 md:gap-10 p-4 md:p-6">
      {/*photo*/}
      <div className="w-48 h-48 md:w-56 md:h-56 rounded-lg overflow-hidden shadow-lg border border-gray-300 anim-fade-up" style={stagger(0)}>
        <img
          src="assets/images/photos/profile_picture.png"
          alt="Jacob Seaman cooking at a scenic overlook"
          className="w-full h-full object-cover"
        />
      </div>
      {/*bio*/}

      <div className="text-center whitespace-pre-line text-sm md:text-[20px] leading-6 text-gray-800 anim-fade-up" style={stagger(1)}>
        {homeBio}
      </div>
    </div>
  </div>
);

export default Home;
