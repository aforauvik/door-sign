"use client";

import {useEffect, useImperativeHandle, useRef} from "react";

export function TurnstileWidget({
	ref,
	siteKey,
	action = "login",
	theme = "dark",
	onToken,
	onExpire,
	onError,
}) {
	const containerRef = useRef(null);
	const widgetIdRef = useRef(null);
	const callbacksRef = useRef({onToken, onExpire, onError});

	useEffect(() => {
		callbacksRef.current = {onToken, onExpire, onError};
	}, [onToken, onExpire, onError]);

	useImperativeHandle(ref, () => ({
		reset() {
			if (
				typeof window !== "undefined" &&
				window.turnstile &&
				widgetIdRef.current !== null
			) {
				window.turnstile.reset(widgetIdRef.current);
			}
		},
	}));

	useEffect(() => {
		if (!siteKey || !containerRef.current) return;

		let cancelled = false;
		let intervalId = null;

		const renderWidget = () => {
			if (
				cancelled ||
				!containerRef.current ||
				widgetIdRef.current !== null ||
				typeof window === "undefined" ||
				!window.turnstile
			) {
				return false;
			}

			widgetIdRef.current = window.turnstile.render(containerRef.current, {
				sitekey: siteKey,
				action,
				theme,
				callback: (token) => {
					callbacksRef.current.onToken?.(token);
				},
				"expired-callback": () => {
					callbacksRef.current.onToken?.("");
					callbacksRef.current.onExpire?.();
				},
				"error-callback": () => {
					callbacksRef.current.onToken?.("");
					callbacksRef.current.onError?.();
				},
			});

			return true;
		};

		if (!renderWidget()) {
			intervalId = setInterval(() => {
				if (renderWidget() && intervalId) {
					clearInterval(intervalId);
					intervalId = null;
				}
			}, 100);
		}

		return () => {
			cancelled = true;
			if (intervalId) {
				clearInterval(intervalId);
			}
			if (
				typeof window !== "undefined" &&
				window.turnstile &&
				widgetIdRef.current !== null
			) {
				window.turnstile.remove(widgetIdRef.current);
				widgetIdRef.current = null;
			}
		};
	}, [siteKey, action, theme]);

	return <div ref={containerRef} className="flex justify-center min-h-[65px]" />;
}
