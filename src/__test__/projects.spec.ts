import { describe, expect, test } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { typecheckProjects } from "../components/utils";
import coding from "../data/coding_projects.json";
import design from "../data/design_projects.json";
import gameDesign from "../data/game_design_projects.json";
import research from "../data/research_projects.json";

const PUBLIC_DIR = fileURLToPath(new URL("../../public", import.meta.url));

const datasets: Record<string, unknown> = {
    coding_projects: coding,
    design_projects: design,
    game_design_projects: gameDesign,
    research_projects: research,
};

describe.each(Object.entries(datasets))("%s.json", (_name, raw) => {
    test("matches the project schema", () => {
        expect(() => typecheckProjects(raw)).not.toThrow();
    });

    const projects = typecheckProjects(raw);

    test("has unique titles", () => {
        const titles = projects.map((p) => p.title);
        expect(new Set(titles).size).toBe(titles.length);
    });

    test.each(projects.map((p) => [p.title, p.date] as const))("%s has a valid date", (_title, date) => {
        expect(Number.isNaN(new Date(date).getTime())).toBe(false);
    });

    const media = projects.flatMap((p) =>
        p.images.map((item) => {
            const src = typeof item.src === "string" ? item.src : item.src.src;
            return [p.title, src] as const;
        })
    );

    if (media.length > 0) {
        test.each(media)("%s: %s exists in public/", (_title, src) => {
            expect(existsSync(resolve(PUBLIC_DIR, src))).toBe(true);
        });
    }
});
