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

			<section
				id="home"
				className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 mt-12 sm:mt-24 px-4 sm:px-6 md:px-10 lg:px-20 min-h-[80vh] overflow-hidden"
			>
				{/* Left — Text */}
				<div className="flex flex-col gap-4 sm:gap-8 text-center sm:text-left min-w-0 flex-1">
					<div className="flex flex-col gap-1 sm:gap-2">
						<span className="hero-text text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-[#c0c0c0] font-light tracking-wide">
							Hello, I&apos;m
						</span>
						<span className="hero-text shimmer-text text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight break-words">
							Harshit Yadav
						</span>
						<span className="hero-text text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[var(--foreground)] font-medium">
							Web Designer
						</span>
					</div>

					<div className="hero-btn flex justify-center sm:justify-start">
						<a
							href="#contact"
							className="hire-btn px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-2xl bg-[#c9f31d] hover:bg-[#b8e018] text-black font-bold text-sm sm:text-lg cursor-pointer inline-block"
						>
							Hire Me &rarr;
						</a>
					</div>
				</div>

				{/* Right — Profile Pic: rectangle, constrained to stay in viewport */}
				<div className="profile-wrap shrink-0 w-32 h-40 sm:w-40 sm:h-52 md:w-48 md:h-60 lg:w-56 lg:h-72 xl:max-w-[min(20rem,40vw)] xl:max-h-[min(28rem,60vh)] xl:w-[min(20rem,40vw)] xl:h-[min(28rem,60vh)]">
					<div className="float-img w-full h-full">
						<div className="profile-ring w-full h-full max-w-full max-h-full">
							<div className="profile-inner relative w-full h-full max-w-full max-h-full aspect-[3/4]">
								<Image
									src={profileImage}
									alt="Harshit Yadav"
									fill
									className="object-cover"
									priority
									sizes="(max-width: 640px) 160px, (max-width: 768px) 192px, (max-width: 1024px) 224px, min(20rem, 40vw)"
								/>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};
