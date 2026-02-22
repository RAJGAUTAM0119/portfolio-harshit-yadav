"use client";

import { useEffect, useRef } from "react";

const MeshBackground = () => {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let animationFrame: number;
		let time = 0;

		// Resize canvas to fill screen
		const resize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		resize();
		window.addEventListener("resize", resize);

		// Grid config
		const COLS = 14;
		const ROWS = 10;

		// Build grid points
		interface Point {
			baseX: number;
			baseY: number;
			x: number;
			y: number;
			phase: number;
			speed: number;
			amplitude: number;
		}

		const getPoints = (): Point[][] => {
			const points: Point[][] = [];
			for (let r = 0; r <= ROWS; r++) {
				points[r] = [];
				for (let c = 0; c <= COLS; c++) {
					const baseX = (c / COLS) * canvas.width;
					const baseY = (r / ROWS) * canvas.height;
					points[r][c] = {
						baseX,
						baseY,
						x: baseX,
						y: baseY,
						phase: Math.random() * Math.PI * 2,
						speed: 0.3 + Math.random() * 0.4,
						amplitude: 18 + Math.random() * 22,
					};
				}
			}
			return points;
		};

		let points = getPoints();
		window.addEventListener("resize", () => {
			points = getPoints();
		});

		const draw = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			time += 0.007;

			// Update point positions with wave motion
			for (let r = 0; r <= ROWS; r++) {
				for (let c = 0; c <= COLS; c++) {
					const p = points[r][c];
					p.x = p.baseX + Math.sin(time * p.speed + p.phase) * p.amplitude;
					p.y =
						p.baseY +
						Math.cos(time * p.speed * 0.7 + p.phase) * p.amplitude * 0.6;
				}
			}

			// Draw horizontal lines
			for (let r = 0; r <= ROWS; r++) {
				ctx.beginPath();
				for (let c = 0; c <= COLS; c++) {
					const p = points[r][c];
					if (c === 0) ctx.moveTo(p.x, p.y);
					else {
						const prev = points[r][c - 1];
						const cpX = (prev.x + p.x) / 2;
						const cpY = (prev.y + p.y) / 2;
						ctx.quadraticCurveTo(prev.x, prev.y, cpX, cpY);
					}
				}
				// Fade lines near edges
				const alpha = r === 0 || r === ROWS ? 0.03 : 0.09;
				ctx.strokeStyle = `rgba(180, 180, 180, ${alpha})`;
				ctx.lineWidth = 0.8;
				ctx.stroke();
			}

			// Draw vertical lines
			for (let c = 0; c <= COLS; c++) {
				ctx.beginPath();
				for (let r = 0; r <= ROWS; r++) {
					const p = points[r][c];
					if (r === 0) ctx.moveTo(p.x, p.y);
					else {
						const prev = points[r - 1][c];
						const cpX = (prev.x + p.x) / 2;
						const cpY = (prev.y + p.y) / 2;
						ctx.quadraticCurveTo(prev.x, prev.y, cpX, cpY);
					}
				}
				const alpha = c === 0 || c === COLS ? 0.03 : 0.09;
				ctx.strokeStyle = `rgba(180, 180, 180, ${alpha})`;
				ctx.lineWidth = 0.8;
				ctx.stroke();
			}

			// Draw glowing intersection dots
			for (let r = 0; r <= ROWS; r++) {
				for (let c = 0; c <= COLS; c++) {
					const p = points[r][c];
					const pulse = Math.sin(time * 1.2 + p.phase) * 0.5 + 0.5;

					// Skip edge dots to avoid harsh borders
					if (r === 0 || r === ROWS || c === 0 || c === COLS) continue;

					const radius = 1 + pulse * 1.2;
					const alpha = 0.15 + pulse * 0.25;

					// Outer glow
					const glow = ctx.createRadialGradient(
						p.x,
						p.y,
						0,
						p.x,
						p.y,
						radius * 5,
					);
					glow.addColorStop(0, `rgba(200, 200, 200, ${alpha * 0.6})`);
					glow.addColorStop(1, `rgba(200, 200, 200, 0)`);
					ctx.beginPath();
					ctx.arc(p.x, p.y, radius * 5, 0, Math.PI * 2);
					ctx.fillStyle = glow;
					ctx.fill();

					// Core dot
					ctx.beginPath();
					ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
					ctx.fillStyle = `rgba(220, 220, 220, ${alpha + 0.1})`;
					ctx.fill();
				}
			}

			// Subtle diagonal cross-lines for mesh depth
			for (let r = 0; r < ROWS; r++) {
				for (let c = 0; c < COLS; c++) {
					if ((r + c) % 3 !== 0) continue; // sparse, not all cells
					const tl = points[r][c];
					const br = points[r + 1][c + 1];
					ctx.beginPath();
					ctx.moveTo(tl.x, tl.y);
					ctx.lineTo(br.x, br.y);
					ctx.strokeStyle = `rgba(160, 160, 160, 0.04)`;
					ctx.lineWidth = 0.5;
					ctx.stroke();
				}
			}

			animationFrame = requestAnimationFrame(draw);
		};

		draw();

		return () => {
			cancelAnimationFrame(animationFrame);
			window.removeEventListener("resize", resize);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className="fixed inset-0 w-full h-full pointer-events-none z-0"
			aria-hidden="true"
		/>
	);
};

export default MeshBackground;
