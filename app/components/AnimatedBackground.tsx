"use client";
import { useState, useEffect, PropsWithChildren } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const AnimatedBackground = ({ children }: PropsWithChildren) => {
	const { theme, setTheme } = useTheme();
	const [colors, setColors] = useState({
		blob1: { light: "bg-violet-300", dark: "bg-purple-400" },
		blob2: { light: "bg-yellow-300", dark: "bg-blue-400" },
		blob3: { light: "bg-pink-300", dark: "bg-indigo-400" },
	});

	const isDark = theme === "dark";

	useEffect(() => {
		const lightColors = [
			"bg-violet-300",
			"bg-purple-300",
			"bg-fuchsia-300",
			"bg-pink-300",
			"bg-rose-300",
			"bg-red-300",
			"bg-orange-300",
			"bg-amber-300",
			"bg-yellow-300",
			"bg-lime-300",
			"bg-green-300",
			"bg-emerald-300",
			"bg-teal-300",
			"bg-cyan-300",
			"bg-sky-300",
			"bg-blue-300",
			"bg-indigo-300",
		];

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
				blob1: {
					light: getRandomColor(lightColors),
					dark: getRandomColor(darkColors),
				},
				blob2: {
					light: getRandomColor(lightColors),
					dark: getRandomColor(darkColors),
				},
				blob3: {
					light: getRandomColor(lightColors),
					dark: getRandomColor(darkColors),
				},
			});
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div
			className={`min-h-screen fixed inset-0 overflow-hidden transition-colors duration-500 ${
				isDark ? "bg-gray-900" : "bg-gray-50"
			}`}>
			<button
				onClick={() => setTheme(isDark ? "light" : "dark")}
				className={`fixed top-6 right-6 z-50 p-3 rounded-full transition-all duration-300 ${
					isDark ? "bg-gray-800 text-yellow-300" : "bg-white text-gray-800"
				} shadow-lg hover:scale-110`}>
				{isDark ? <Sun size={24} /> : <Moon size={24} />}
			</button>
			<div className="absolute inset-0">
				<div
					className={`absolute w-96 h-96 ${
						isDark ? colors.blob1.dark : colors.blob1.light
					} rounded-full ${
						isDark ? "mix-blend-lighten" : "mix-blend-multiply"
					} filter blur-3xl ${
						isDark ? "opacity-60" : "opacity-70"
					} animate-sporadic-1 transition-colors duration-1000`}
					style={{ left: "10%", top: "20%" }}></div>
				<div
					className={`absolute w-96 h-96 ${
						isDark ? colors.blob2.dark : colors.blob2.light
					} rounded-full ${
						isDark ? "mix-blend-lighten" : "mix-blend-multiply"
					} filter blur-3xl ${
						isDark ? "opacity-60" : "opacity-70"
					} animate-sporadic-2 transition-colors duration-1000`}
					style={{ right: "10%", top: "30%" }}></div>
				<div
					className={`absolute w-96 h-96 ${
						isDark ? colors.blob3.dark : colors.blob3.light
					} rounded-full ${
						isDark ? "mix-blend-lighten" : "mix-blend-multiply"
					} filter blur-3xl ${
						isDark ? "opacity-60" : "opacity-70"
					} animate-sporadic-3 transition-colors duration-1000`}
					style={{ left: "50%", bottom: "20%" }}></div>
			</div>

			{children}
		</div>
	);
};

export default AnimatedBackground;
