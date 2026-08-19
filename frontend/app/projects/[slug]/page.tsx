import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { portfolioData } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { slugify } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = portfolioData.projects.find(
    (p) => slugify(p.title) === params.slug
  );

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          <span>Back to Projects</span>
        </Link>

        <Card>
          <div className="h-64 md:h-80 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center rounded-t-2xl">
            <span className="text-8xl font-bold text-gradient opacity-60">
              {project.title.charAt(0)}
            </span>
          </div>
          <CardContent className="p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {project.title}
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gradient" size="lg">
                <ExternalLink size={18} className="mr-2" />
                View on GitHub
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
