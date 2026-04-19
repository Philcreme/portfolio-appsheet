import { notFound, redirect } from "next/navigation";
import { projects } from "@/lib/data";

interface Props { params: Promise<{ id: string }> }

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));
  if (!project) notFound();
  redirect(`/case-studies/${id}`);
}
