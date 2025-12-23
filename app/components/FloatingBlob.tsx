"use client";
import { useState, useLayoutEffect } from "react";

export const FloatingBlobs = () => {
	const [colors, setColors] = useState({
		blob1: "bg-purple-400",
		blob2: "bg-blue-400",
		blob3: "bg-indigo-400",
	});

	useLayoutEffect(() => {
		const darkColors = [
			"bg-violet-400",
			"bg-purple-400",
			"bg-fuchsia-400",
			"bg-pink-400",
			"bg-rose-400",
			"bg-red-400",
			"bg-orange-400",
			"bg-amber-400",
			"bg-yellow-400",
			"bg-lime-400",
			"bg-green-400",
			"bg-emerald-400",
			"bg-teal-400",
			"bg-cyan-400",
			"bg-sky-400",
			"bg-blue-400",
			"bg-indigo-400",
		];
		const interval = setInterval(() => {
			const getRandomColor = (colorArray: string[]) => {
				return colorArray[Math.floor(Math.random() * colorArray.length)];
			};

			setColors({
				blob1: getRandomColor(darkColors),
				blob2: getRandomColor(darkColors),
				blob3: getRandomColor(darkColors),
			});
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div
			className={`min-h-screen fixed inset-0 overflow-hidden transition-colors duration-500 bg-gray-900"}`}>
			<div className="absolute inset-0">
				<div
					className={`absolute w-96 h-96 ${colors.blob1} rounded-full mix-blend-lighten filter blur-3xl opacity-60
					animate-sporadic-1 transition-colors duration-1000`}
					style={{ left: "10%", top: "20%" }}></div>
				<div
					className={`absolute w-96 h-96 ${colors.blob2} rounded-full mix-blend-lighten filter blur-3xl opacity-60
					animate-sporadic-2 transition-colors duration-1000`}
					style={{ right: "10%", top: "30%" }}></div>
				<div
					className={`absolute w-96 h-96 ${colors.blob3} rounded-full mix-blend-lighten filter blur-3xl opacity-60
					animate-sporadic-3 transition-colors duration-1000`}
					style={{ left: "50%", bottom: "20%" }}></div>
			</div>
		</div>
	);
};
