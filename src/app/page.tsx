import Nav from "./components/nav/Nav";
import Footer from "./components/footer/Footer";
import { About } from "./pages/About/About";
import { Contact } from "./pages/Contact/Contact";
import { Home } from "./pages/Home/Home";
import { Projects } from "./pages/Projects/Projects";

export default function Page() {
	return (
		<div className="flex flex-col min-h-screen w-full">
			{/* Sticky Nav */}
			<header className="top-0 z-50 w-full">
				<Nav />
			</header>

			{/* Main content */}
			<main className="flex flex-col w-full">
				{/* Each section gets responsive horizontal padding and max-width centering */}
				<section
					id="home"
					className="w-full px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 py-8 sm:py-12"
				>
					<Home />
				</section>

				<section
					id="about"
					className=" w-full px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 py-8 sm:py-12"
				>
					<About />
				</section>

				<section
					id="projects"
					className=" w-full px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 py-8 sm:py-12"
				>
					<Projects />
				</section>

				<section
					id="contact"
					className=" w-full px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 py-8 sm:py-12"
				>
					<Contact />
				</section>
			</main>
			<Footer />
		</div>
	);
}
