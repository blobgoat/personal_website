import { useEffect, useRef, type JSX } from "react";
import { Reveal, Typewriter, typewriterDuration, type TypeSegment } from "./components/animations";

// Page title types out, then the first project card fades in once it's done
const titleSegments: TypeSegment[] = [{ text: "Coding Projects!" }];
const TITLE_START_MS = 200;
const TITLE_CHAR_MS = 55;
const firstCardDelayMs = typewriterDuration(titleSegments, TITLE_START_MS, TITLE_CHAR_MS) + 150;
import { typecheckProjects, type Project } from "./components/utils";
import rawconfig from "./data/coding_projects.json";
import { BottomProjectInfoCard, RegularInfoTitleCard, RegularProjectInfoCard, TopProjectInfoCard } from "./components/projectInfoCard";
import ProjectCarousel from "./components/projectCarousel";
import type { ButtonCarouselInstance } from "button-carousel";
// import { type ButtonCarouselInstance, type ButtonCarouselOptions } from "button-carousel"
// import ProjectCarousel from "./components/projectCarousel";


export function Code() {
    return (
        <><div className="text-center text-[50px] font-['BreeSerif'] font-semibold pt-10 pb-5 leading-tight">
            <Typewriter segments={titleSegments} startDelayMs={TITLE_START_MS} charDelayMs={TITLE_CHAR_MS} />
        </div>
            <div className="w-full max-w-4xl mx-auto" >
                <MockCodeList />
            </div>
        </>
    );
}


function MockCodeList() {

    //for each object in data/coding_projects.json, create a CodingProjectCard object to append to the list
    const projects: Project[] = typecheckProjects(rawconfig);
    const CodingCardsList: JSX.Element[] = projects
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((project: Project, i: number) => (
            <CodingProjectCard key={project.title} project={project} first={i === 0} />
        ));

    return (<ul className="list-disc list-inside">{CodingCardsList}</ul>);
}

function CodingProjectCard({ project, first = false }: { project: Project; first?: boolean }) {
    if (!project.technologies) {
        throw new Error("Project technologies is undefined");
    }

    const carouselContainerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!carouselContainerRef.current) return;

        // Clear old carousel content if project changes
        carouselContainerRef.current.innerHTML = "";

        const carouselInstance: ButtonCarouselInstance = ProjectCarousel({
            items: project.images,
            initialIndex: 0,
            container: carouselContainerRef.current,
        });

        return () => {
            carouselInstance.destroy?.();
            carouselContainerRef.current?.replaceChildren();
        };
    }, [project.images]);

    //const carouselInstance: ButtonCarouselInstance = ProjectCarousel(imageConfig);

    return (
        <Reveal className="center" immediate={first} delayMs={first ? firstCardDelayMs : 0}>
            <TopProjectInfoCard title={project.title} date={project.date} handleClick={() => (project)} children={undefined} />
            <RegularInfoTitleCard title="Technologies:" handleClick={() => (project)} >
                {project.technologies.join(", ")}
            </RegularInfoTitleCard>
            {project.images.length > 0 && (
                <RegularProjectInfoCard handleClick={() => (project)} >
                    <div className="flex justify-center" ref={carouselContainerRef} />
                </RegularProjectInfoCard>
            )}
            <RegularInfoTitleCard title="Description:" description={project.description as { type: "tailwind"; content: { type: "text"; value: string; }[]; }} handleClick={() => (project)} children={undefined} >
            </RegularInfoTitleCard>

            <BottomProjectInfoCard links={project.affiliatedLinks} handleClick={() => (project)} children={undefined} />
            {/* need to add a gap between each project card */}
            <div className="h-4"></div>
        </Reveal>
    );
}

