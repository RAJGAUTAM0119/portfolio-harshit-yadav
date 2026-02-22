import React from "react";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

const projects = [
	{
		title: "E-Commerce Platform",
		description:
			"Full-stack online store with cart, checkout, and admin dashboard. Built for performance and SEO.",
		tech: ["Next.js", "Node.js", "PostgreSQL"],
		href: "#",
	},
	{
		title: "Portfolio CMS",
		description:
			"Headless CMS for portfolios with rich content and image optimization.",
		tech: ["React", "Contentful", "Vercel"],
		href: "#",
	},
	{
		title: "SEO Analytics Dashboard",
		description:
			"Track rankings, backlinks, and keyword performance in one place.",
		tech: ["TypeScript", "Charts.js", "REST API"],
		href: "#",
	},
];

export const Projects = () => {
	return (
		<section
			id="projects"
			className="min-h-[80vh]  py-12 sm:py-16 md:py-20 flex flex-col"
		>
			<h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-500 dark:text-gray-400 tracking-wide mb-2">
				Projects
			</h2>
			<p className="text-lg sm:text-xl text-foreground mb-8 sm:mb-10 max-w-2xl">
				Some of my recent work — websites, tools, and side projects.
			</p>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
				{projects.map((project, i) => (
					<a
						key={i}
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
						className="group block p-4 sm:p-5 md:p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm hover:border-[#c9f31d]/50 hover:shadow-lg hover:shadow-[#c9f31d]/10 transition-all duration-300"
					>
						<div className="flex justify-between items-start gap-2 mb-3 ">
							<h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-[#c9f31d] transition-colors">
								{project.title}
							</h3>
							<HiArrowTopRightOnSquare className="w-5 h-5 text-gray-400 group-hover:text-[#c9f31d] shrink-0 transition-colors" />
						</div>
						<p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
							{project.description}
						</p>
						<div className="flex flex-wrap gap-2">
							{project.tech.map((t, j) => (
								<span
									key={j}
									className="text-xs sm:text-sm px-2.5 py-1 rounded-full bg-[#c9f31d]/15 text-foreground border border-[#c9f31d]/30"
								>
									{t}
								</span>
							))}
						</div>
					</a>
				))}
			</div>
		</section>
	);
};
