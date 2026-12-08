"use client";

import {useState, useEffect} from "react";

export function useLiveClock() {
	const [clock, setClock] = useState({time: "", date: ""});

	useEffect(() => {
		const updateTime = () => {
			const now = new Date();
			let hours = now.getHours();
			const minutes = now.getMinutes().toString().padStart(2, "0");
			const ampm = hours >= 12 ? "PM" : "AM";
			hours = hours % 12;
			hours = hours || 12;

			const time = `${hours}:${minutes} ${ampm}`;
			const date = now.toLocaleDateString("en-US", {
				weekday: "long",
				month: "short",
				day: "numeric",
			});

			setClock({time, date});
		};

		updateTime();
		const interval = setInterval(updateTime, 1000);
		return () => clearInterval(interval);
	}, []);

	return clock;
}
