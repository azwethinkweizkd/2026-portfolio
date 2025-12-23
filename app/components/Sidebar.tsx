"use client";

import { useState } from "react";
import { useTheme } from "next-themes";

const Sidebar = () => {
	const { theme } = useTheme();
	const [hoveredItem, setHoveredItem] = useState<string | null>(null);

	const isDark = theme === "dark";

	const navItems = [
		{ id: "home", label: "Home" },
		{ id: "profile", label: "Profile" },
		{ id: "documents", label: "Documents" },
		{ id: "messages", label: "Messages" },
		{ id: "notifications", label: "Notifications" },
		{ id: "search", label: "Search" },
		{ id: "favorites", label: "Favorites" },
		{ id: "settings", label: "Settings" },
	];

	return (
		<div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-6">
			{navItems.map((item) => {
				const isHovered = hoveredItem === item.id;

				return (
					<button
						key={item.id}
						onMouseEnter={() => setHoveredItem(item.id)}
						onMouseLeave={() => setHoveredItem(null)}
						className={`text-left transition-all duration-300 ease-out ${
							isDark
								? "text-gray-300 hover:text-white mix-blend-lighten"
								: "text-gray-600 hover:text-gray-900 mix-blend-multiply"
						}`}>
						<span
							className={`font-medium whitespace-nowrap inline-block transition-all duration-300 ease-out ${
								isHovered ? "text-2xl scale-110" : "text-base scale-100"
							}`}>
							{item.label}
						</span>
					</button>
				);
			})}
		</div>
	);
};

export default Sidebar;
