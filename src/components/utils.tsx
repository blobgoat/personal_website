import type { ButtonCarouselItem } from "button-carousel";
import { z } from "zod";

export const labels: string[] = ["Code", "Research", "Design", "Game Design"];

export const homeBio: string =
    "B.S. in Computer Science, University of Washington (Paul G. Allen School, Class of 2025) \n \n Passionate about bridging technology with people I have worked as a programmer, researcher, writer, collaborative leader, and designer.";

export const tabColorActive: string = "#362F27";
export const tabColorPressed: string = "#444240";
export const tabText: string = "font-[Inter] text-[16px] md:text-[25px] underline text-[#4EC9B0]";
export const tabColorActiveHover: string = "#362F27";
export const tabColorPressedHover: string = "#362F27";
export const tabminWidth: string = "69px";
export const tabminHeight: string = "88.59px";
export const tabminPaddingX: string = "16px";
export const tabminPaddingY: string = "10px";

export const SUBHEADING = "text-base md:text-lg font-semibold tracking-wide text-gray-900";
export const TEXT = "text-sm md:text-[15px] leading-6 text-gray-800";

export interface Project {
    date: string;
    title: string;
    description:
    | {
        type: "tailwind";
        content: (
            | { type: "text"; value: string }
            | {
                type: "list";
                style: "bullet" | "number";
                items: { type: "text"; value: string }[];
            }
        )[];
    }
    | string;
    images: ButtonCarouselItem[];
    affiliatedLinks: { label: string; link: string }[];
    technologies?: string[];
    skills?: string[];
}

const TextSchema = z.object({
    type: z.literal("text"),
    value: z.string(),
});

const ListSchema = z.object({
    type: z.literal("list"),
    style: z.union([z.literal("bullet"), z.literal("number")]),
    items: z.array(TextSchema),
});

const TailwindDescriptionSchema = z.object({
    type: z.literal("tailwind"),
    content: z.array(z.union([TextSchema, ListSchema])),
});

const ButtonCarouselItemSchema = z.custom<ButtonCarouselItem>(
    (value) => {
        return (
            typeof value === "object" &&
            value !== null &&
            "type" in value &&
            "src" in value
        );
    },
    {
        message: "Invalid ButtonCarouselItem",
    }
);

const ProjectSchema = z
    .object({
        date: z.string(),
        title: z.string(),

        description: z.union([
            TailwindDescriptionSchema,
            z.string(),
        ]),

        images: z.array(ButtonCarouselItemSchema),

        affiliatedLinks: z.array(
            z.object({
                label: z.string(),
                link: z.string(),
            })
        ),

        technologies: z.array(z.string()).optional(),
        skills: z.array(z.string()).optional(),
    })
    .refine(
        (project) =>
            Number(project.technologies !== undefined) +
            Number(project.skills !== undefined) ===
            1,
        {
            message: "Project must have exactly one of technologies or skills",
        }
    );

export function typecheckProjects(rawconfig: unknown): Project[] {
    return z.array(ProjectSchema).parse(rawconfig);
}