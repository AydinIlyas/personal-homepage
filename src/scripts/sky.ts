/**
 * The hero's moving light: a small WebGL shader that blends five soft colours.
 *
 * What it does:
 * - The colours drift slowly. Near the pointer the light gives way, and
 *   comes back to rest when the pointer stops.
 * - On load the warm light starts low and rises once, like a sunrise.
 * - When `data-theme` on <html> changes, day blends into night (a "sunset").
 *
 * Why it stays cheap: it renders at a third of the CSS size (it is all blur, so
 * nothing is lost), at most 30 times per second, and stops while the hero is
 * off screen or the tab is hidden.
 *
 * Fallbacks: the CSS gradient `--sky` sits behind the canvas and has the same
 * colours. If WebGL is missing or the context is lost, that gradient shows. With
 * reduced motion, one still frame is drawn per theme.
 *
 * The colours below mirror `--sky` in global.css. Change both together.
 */

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;   // canvas size in pixels
uniform float uTime;  // seconds
uniform float uNight; // 0 = day, 1 = night
uniform float uRise;  // 0 = before sunrise, 1 = settled
uniform vec3 uPointer; // x, y (0..1, y down) and strength 0..1

float glow(vec2 p, vec2 centre, vec2 size) {
	vec2 d = (p - centre) / size;
	return exp(-dot(d, d) * 1.6);
}

void main() {
	vec2 p = gl_FragCoord.xy / uSize;
	p.y = 1. - p.y;

	vec2 away = p - uPointer.xy;
	p += away * .55 * uPointer.z * exp(-dot(away, away) * 9.);
	p += .045 * vec2(sin(uTime * .33 + p.y * 5.), cos(uTime * .27 + p.x * 4.));

	float low = (1. - uRise) * .45;
	vec2 drift = vec2(sin(uTime * .19), cos(uTime * .23));
	float high  = glow(p, vec2(.82, .12 - low) + drift * vec2(-.10, .08), vec2(.55, .70));
	float left  = glow(p, vec2(.18, .02 - low) + drift.yx * vec2(.10, .06), vec2(.50, .62));
	float warm  = glow(p, vec2(.56, .66 + low) + drift * vec2(.14, -.07), vec2(.44, .46));
	float green = glow(p, vec2(.06, .62 + low) + drift.yx * vec2(.08, -.10), vec2(.46, .52));

	vec3 c = mix(vec3(.863, .929, .969), vec3(.047, .102, .149), uNight);
	c = mix(c, mix(vec3(.663, .847, .980), vec3(.078, .227, .369), uNight), left);
	c = mix(c, mix(vec3(.749, .933, .859), vec3(.075, .290, .267), uNight), green);
	// Slightly stronger than the blue in --sky, because the drift spreads it out.
	c = mix(c, mix(vec3(.440, .710, .950), vec3(.122, .373, .576), uNight), high);
	// Warm goes last and slightly pinker than --sky: mixed under blue it turns grey.
	c = mix(c, mix(vec3(1., .855, .725), vec3(.420, .290, .200), uNight), warm * .95);

	// One step of noise hides the banding that 8-bit gradients show.
	c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
	gl_FragColor = vec4(c, 1.);
}`;

const SCALE = 1 / 3;
const FRAME_MS = 1000 / 30;

/** Compiles and links the program, or returns null if the GPU driver refuses. */
function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
	const program = gl.createProgram();
	if (!program) return null;
	for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Starts the light on a canvas. Does nothing if WebGL is not available. */
export function initSky(canvas: HTMLCanvasElement): void {
	const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
	const program = gl && createProgram(gl);
	if (!gl || !program) return;

	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	// One triangle that covers the whole canvas.
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const position = gl.getAttribLocation(program, 'a');
	gl.enableVertexAttribArray(position);
	gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
	const uniform = (name: string) => gl.getUniformLocation(program, name);
	const uSize = uniform('uSize');
	const uTime = uniform('uTime');
	const uNight = uniform('uNight');
	const uRise = uniform('uRise');
	const uPointer = uniform('uPointer');

	const root = document.documentElement;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	const isNight = () => (root.dataset.theme === 'dark' ? 1 : 0);

	let night: number = isNight();
	let rise = 0;
	let time = 0;
	let last = 0;
	let frame = 0;
	let onScreen = true;
	let lost = false;
	const pointer = { x: 0.5, y: 0.5, strength: 0, toX: 0.5, toY: 0.5, toStrength: 0 };

	function draw() {
		if (lost) return;
		gl!.uniform2f(uSize, canvas.width, canvas.height);
		gl!.uniform1f(uTime, time);
		gl!.uniform1f(uNight, night);
		gl!.uniform1f(uRise, 1 - (1 - rise) ** 4);
		gl!.uniform3f(uPointer, pointer.x, pointer.y, pointer.strength);
		gl!.drawArrays(gl!.TRIANGLES, 0, 3);
	}

	function tick(now: number) {
		frame = requestAnimationFrame(tick);
		if (now - last < FRAME_MS - 2) return;
		// After a pause, continue where we stopped instead of jumping ahead.
		const dt = Math.min((now - last) / 1000, 0.1);
		last = now;
		time += dt;
		rise = Math.min(1, rise + dt / 2.6);
		night += (isNight() - night) * (1 - Math.exp(-dt * 2.6));
		const follow = 1 - Math.exp(-dt * 4);
		pointer.x += (pointer.toX - pointer.x) * follow;
		pointer.y += (pointer.toY - pointer.y) * follow;
		pointer.strength += (pointer.toStrength - pointer.strength) * (1 - Math.exp(-dt * 2));
		pointer.toStrength *= Math.exp(-dt * 0.8);
		draw();
	}

	/** Runs or pauses the loop depending on visibility and motion settings. */
	function update() {
		cancelAnimationFrame(frame);
		if (reduced.matches) {
			night = isNight();
			rise = 1;
			pointer.strength = 0;
			draw();
		} else if (onScreen && !document.hidden && !lost) {
			frame = requestAnimationFrame(tick);
		}
	}

	new ResizeObserver(() => {
		canvas.width = Math.max(1, Math.round(canvas.clientWidth * SCALE));
		canvas.height = Math.max(1, Math.round(canvas.clientHeight * SCALE));
		gl.viewport(0, 0, canvas.width, canvas.height);
		draw();
	}).observe(canvas);

	new IntersectionObserver(([entry]) => {
		onScreen = entry.isIntersecting;
		update();
	}).observe(canvas);

	new MutationObserver(() => {
		if (reduced.matches) update();
	}).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

	document.addEventListener('visibilitychange', update);
	reduced.addEventListener('change', update);
	canvas.addEventListener('webglcontextlost', () => {
		lost = true;
		canvas.hidden = true;
		update();
	});

	window.addEventListener(
		'pointermove',
		(event) => {
			const box = canvas.getBoundingClientRect();
			if (event.clientY > box.bottom) return;
			pointer.toX = (event.clientX - box.left) / box.width;
			pointer.toY = (event.clientY - box.top) / box.height;
			pointer.toStrength = 1;
		},
		{ passive: true },
	);

	update();
}
