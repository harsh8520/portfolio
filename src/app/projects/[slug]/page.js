import { notFound } from "next/navigation";
import projectDetails from "@/data/projectDetails";
import ProjectDetailClient from "./ProjectDescription";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = projectDetails.find((p) => p.slug === slug);

    if (!project) {
        return { title: "Project Not Found" };
    }

    return {
        title: project.title,
        description: Array.isArray(project.description)
            ? project.description[0]
            : project.description,
    };
}

export default async function ProjectDetail({ params }) {

    const { slug } = await params;

    const project = projectDetails.find(
        (project) => project.slug === slug
    );

    if (!project) {
        notFound();
    }

    return (
        <ProjectDetailClient project={project} />
    );
}