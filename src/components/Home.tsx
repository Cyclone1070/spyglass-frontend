import SpyglassSvg from "../assets/spyglass.svg?react";
import { SearchBar } from "./SearchBar";

function Home() {
	return (
		<div
			className={
				`w-full grow flex flex-col items-center p-4 pt-20 gap-25 ` +
				`md:pt-30 md:gap-35`
			}
		>
			<SearchBar
				className={`w-full h-14`}
				placeholder="Search for any media, title only for best results"
				autoFocus={true}
			/>
			<SpyglassSvg className={`max-w-100 mx-8`} />
			<footer
				className={
					"absolute bottom-0 right-0 m-6 flex items-center gap-4"
				}
			>
				<a
					className={"text-(--accent) hover:underline"}
					href="https://github.com/Cyclone1070/spyglass"
					target="_blank"
					rel="noopener noreferrer"
				>
					Backend GitHub
				</a>
				<a
					className={"text-(--accent) hover:underline"}
					href="https://fmhy.net"
					target="_blank"
					rel="noopener noreferrer"
				>
					Visit the megathread
				</a>
			</footer>
		</div>
	);
}

export default Home;
