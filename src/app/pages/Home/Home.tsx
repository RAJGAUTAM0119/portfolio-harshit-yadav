import Image from "next/image";
import React from "react";
import profileImage from "../../../../public/images/harshit.jpeg";

export const Home = () => {
	return (
		<>
			<style>{`
				@keyframes fadeInLeft {
					from { opacity: 0; transform: translateX(-40px); }
					to   { opacity: 1; transform: translateX(0); }
				}
				@keyframes fadeInRight {
					from { opacity: 0; transform: translateX(40px); }
					to   { opacity: 1; transform: translateX(0); }
				}
				@keyframes floatY {
					0%, 100% { transform: translateY(0px); }
					50%       { transform: translateY(-10px); }
				}
				@keyframes shimmer {
					0%   { background-position: -200% center; }
					100% { background-position: 200% center; }
				}

				.hero-text { animation: fadeInLeft 0.8s ease both; }
				.hero-text:nth-child(1) { animation-delay: 0.1s; }
				.hero-text:nth-child(2) { animation-delay: 0.25s; }
				.hero-text:nth-child(3) { animation-delay: 0.4s; }

				.hero-btn  { animation: fadeInLeft 0.8s ease 0.6s both; }
				.profile-wrap { animation: fadeInRight 0.9s ease 0.3s both; }

				.float-img { animation: floatY 4s ease-in-out infinite; }

				/* Rectangle profile frame with gradient border */
				.profile-ring {
					padding: 3px;
					border-radius: 1rem;
					background: linear-gradient(135deg, #c9f31d 0%, #1dffc9 50%, #00d4ff 100%);
					box-shadow:
						0 0 24px rgba(201, 243, 29, 0.30),
						0 0 60px rgba(201, 243, 29, 0.10),
						0 16px 48px rgba(0, 0, 0, 0.55);
				}
				.profile-inner {
					border-radius: calc(1rem - 3px);
					overflow: hidden;
					background: #0d0d0d;
					padding: 3px;
				}
				.profile-inner img {
					border-radius: calc(1rem - 6px);
					display: block;
				}

				/* Shimmer on name */
				.shimmer-text {
					background: linear-gradient(
						90deg,
						#c9f31d 0%,
						#fff9a0 40%,
						#c9f31d 60%,
						#8bad00 100%
					);
					background-size: 200% auto;
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
					background-clip: text;
					animation: shimmer 10s linear infinite;
				}

				/* Hire Me button */
				.hire-btn {
					position: relative;
					overflow: hidden;
					transition: transform 0.2s ease, box-shadow 0.2s ease;
					box-shadow: 0 4px 20px rgba(201, 243, 29, 0.35);
				}
				.hire-btn:hover {
					transform: translateY(-2px);
					box-shadow: 0 8px 30px rgba(201, 243, 29, 0.55);
				}
				.hire-btn::after {
					content: "";
					position: absolute;
					inset: 0;
					background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%);
					transform: translateX(-100%);
					transition: transform 0.5s ease;
				}
				.hire-btn:hover::after { transform: translateX(100%); }
			`}</style>

			{/* No extra top margin: page.tsx main has pt-16 to clear fixed nav */}
			<section className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8 min-h-[60vh] sm:min-h-[65vh] overflow-hidden min-w-0">
				{/* Left — Text */}
				<div className="flex flex-col  gap-2 sm:gap-4 md:gap-6 text-center sm:text-left min-w-0 flex-1 w-full">
					<div className="flex flex-col gap-1 items-start sm:gap-2 min-w-0">
						<span className="hero-text text-3xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl text-[#c0c0c0] font-light tracking-wide">
							Hello, I&apos;m
						</span>
						<span className="hero-text  shimmer-text text-4xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight wrap-break-words min-w-0">
							Harshit Yadav
						</span>
						<span className="hero-text text-3xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[var(--foreground)] font-medium">
							Web Designer
						</span>
					</div>

					<div className="hero-btn flex justify-center sm:justify-start">
						<a
							href="#contact"
							className="hire-btn px-4 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 rounded-xl sm:rounded-2xl bg-[#c9f31d] hover:bg-[#b8e018] text-black font-bold text-sm sm:text-base lg:text-lg cursor-pointer inline-block"
						>
							Hire Me &rarr;
						</a>
					</div>
				</div>

				{/* Right — Profile Pic: rectangle, responsive and stays in viewport */}
				<div className="profile-wrap shrink-0 w-28 h-36 sm:w-36 sm:h-48 md:w-44 md:h-56 lg:w-52 lg:h-64 xl:w-[min(20rem,38vw)] xl:h-[min(26rem,55vh)] max-w-[80vw] sm:max-w-none">
					<div className="float-img w-full h-full">
						<div className="profile-ring w-full h-full max-w-full max-h-full">
							<div className="profile-inner  relative w-full h-full max-w-full max-h-full aspect-[3/4]">
								<Image
									src={profileImage}
									alt="Harshit Yadav"
									fill
									className="object-cover"
									priority
									sizes="(max-width: 640px) 128px, (max-width: 768px) 176px, (max-width: 1024px) 208px, min(20rem, 38vw)"
								/>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};
