"use client";
import { useState, useLayoutEffect } from "react";

export const AirStream = () => {
	const [colors, setColors] = useState({
		stream1: "bg-violet-300",
		stream2: "bg-yellow-300",
		stream3: "bg-pink-300",
	});

	useLayoutEffect(() => {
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
		const interval = setInterval(() => {
			const getRandomColor = (colorArray: string[]) => {
				return colorArray[Math.floor(Math.random() * colorArray.length)];
			};

			setColors({
				stream1: getRandomColor(lightColors),
				stream2: getRandomColor(lightColors),
				stream3: getRandomColor(lightColors),
			});
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className="min-h-screen fixed inset-0 overflow-hidden transition-colors duration-500 bg-gray-50">
			{/* same "absolute inset-0" wrapper like your blobs */}
			<div className="absolute inset-0">
				{/* Ribbon 1 */}
				<div
					className={[
						"air-ribbon absolute left-1/2 top-[18%] h-[220px] w-[1200px]",
						"-translate-x-1/2 rounded-full blur-2xl",
						"opacity-[0.55]",
						"bg-[conic-gradient(from_180deg_at_50%_50%,rgba(56,189,248,0)_0deg,rgba(56,189,248,0.55)_60deg,rgba(167,139,250,0.55)_140deg,rgba(56,189,248,0)_220deg)]",
						"mask-[radial-gradient(closest-side,black_55%,transparent_78%)]",
					].join(" ")}
					style={{
						transform: "translateX(-50%) rotate(-10deg)",
						animation:
							"var(--animate-air-drift-slow), var(--animate-air-wave-slow)",
					}}
				/>

				{/* Ribbon 2 */}
				<div
					className={[
						"air-ribbon absolute left-1/2 top-[42%] h-[260px] w-[1400px]",
						"-translate-x-1/2 rounded-full blur-2xl",
						"opacity-[0.5]",
						"bg-[conic-gradient(from_210deg_at_50%_50%,rgba(34,211,238,0)_0deg,rgba(34,211,238,0.55)_70deg,rgba(34,197,94,0.45)_160deg,rgba(34,211,238,0)_250deg)]",
						"mask-[radial-gradient(closest-side,black_52%,transparent_80%)]",
					].join(" ")}
					style={{
						transform: "translateX(-50%) rotate(6deg)",
						animation:
							"var(--animate-air-drift-med), var(--animate-air-wave-med)",
					}}
				/>

				{/* Ribbon 3 */}
				<div
					className={[
						"air-ribbon absolute left-1/2 top-[66%] h-[200px] w-[1100px]",
						"-translate-x-1/2 rounded-full blur-2xl",
						"opacity-[0.45]",
						"bg-[conic-gradient(from_160deg_at_50%_50%,rgba(251,113,133,0)_0deg,rgba(251,113,133,0.5)_65deg,rgba(250,204,21,0.45)_150deg,rgba(251,113,133,0)_240deg)]",
						"mask-[radial-gradient(closest-side,black_58%,transparent_82%)]",
					].join(" ")}
					style={{
						transform: "translateX(-50%) rotate(-2deg)",
						animation:
							"var(--animate-air-drift-fast), var(--animate-air-wave-fast)",
					}}
				/>
			</div>
		</div>
	);
};
