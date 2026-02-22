import React from "react";
import { FaCheck } from "react-icons/fa";

const skills = [
	"Branding & Design",
	"Digital Marketing",
	"Web Development",
	"Product Design",
];

export const About = () => {
	return (
		<section
			id="about"
			className="min-h-[80vh] py-12 sm:py-16 md:py-20 flex flex-col justify-center"
		>
			<div className="flex flex-col gap-6 sm:gap-8 md:gap-10 max-w-4xl">
				<h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-500 dark:text-gray-400 tracking-wide">
					About Me
				</h2>

				<p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-foreground leading-tight">
					Professional{" "}
					<span className="text-[#c9f31d] font-bold">Problem Solutions</span>{" "}
					For Digital Products
				</p>

				<p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 w-full max-w-2xl leading-relaxed">
					A developer turning ideas into pixels and logic — I&apos;m Harshit
					Yadav, a web developer learning, building, and occasionally arguing
					with my code—mostly after midnight, when &quot;one last fix&quot;
					turns into a full rebuild.
				</p>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full max-w-xl">
					{skills.map((skill, i) => (
						<p
							key={i}
							className="flex items-center gap-2 text-sm sm:text-base text-foreground"
						>
							<FaCheck className="text-[#c9f31d] shrink-0" aria-hidden />
							{skill}
						</p>
					))}
				</div>
			</div>
		</section>
	);
};
