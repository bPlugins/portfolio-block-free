/**
 * Draws the sample images in public/images/samples, used by the built-in
 * templates (includes/Templates/Parts.php, photo()).
 *
 * Every picture is built here from SVG shapes and gradients and saved as
 * WebP, so the images are original to this plugin and released under the
 * same license (GPLv3). No photo or third-party artwork is used.
 *
 * Usage (needs Playwright and Google Chrome; not part of the plugin build):
 *   node build-tools/generate-sample-images.js <path-to-playwright> public/images/samples
 */
const { chromium } = require( process.argv[ 2 ] );
const fs = require( 'fs' );
const out = process.argv[ 3 ];

const W = 1000;
const H = 750;

// Deterministic pseudo-random, so the images are reproducible.
let seed = 7;
const rnd = () => {
	seed |= 0;
	seed = ( seed + 0x6d2b79f5 ) | 0;
	let t = Math.imul( seed ^ ( seed >>> 15 ), 1 | seed );
	t = ( t + Math.imul( t ^ ( t >>> 7 ), 61 | t ) ) ^ t;
	return ( ( t ^ ( t >>> 14 ) ) >>> 0 ) / 4294967296;
};
const f = ( n ) => n.toFixed( 1 );

/* ------------------------------------------------------------ helpers */

const svg = ( defs, body ) => `<svg xmlns="http://www.w3.org/2000/svg" width="${ W }" height="${ H }" viewBox="0 0 ${ W } ${ H }">
	<defs>
		<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
		<filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
		<filter id="glow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
		<filter id="shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".22"/></filter>
		${ defs }
	</defs>
	${ body }
</svg>`;

const lin = ( id, stops, x2 = 0, y2 = 1 ) =>
	`<linearGradient id="${ id }" x1="0" y1="0" x2="${ x2 }" y2="${ y2 }">${ stops
		.map( ( c, i ) => `<stop offset="${ ( i / ( stops.length - 1 ) ).toFixed( 2 ) }" stop-color="${ c }"/>` )
		.join( '' ) }</linearGradient>`;

const rad = ( id, inner, outer ) =>
	`<radialGradient id="${ id }"><stop offset="0" stop-color="${ inner }"/><stop offset="1" stop-color="${ outer }" stop-opacity="0"/></radialGradient>`;

// A jagged ridge line from left to right, closed to the bottom.
const ridge = ( base, amp, steps, s, bottom = H ) => {
	seed = s;
	let d = `M0 ${ bottom } L0 ${ base }`;
	for ( let i = 0; i <= steps; i++ ) {
		d += ` L${ f( ( W / steps ) * i ) } ${ f( base - rnd() * amp ) }`;
	}
	return d + ` L${ W } ${ bottom } Z`;
};

const clouds = ( list, fill = '#fff', opacity = 0.9 ) =>
	`<g fill="${ fill }" opacity="${ opacity }">${ list
		.map( ( [ x, y, s ] ) => `<ellipse cx="${ x }" cy="${ y }" rx="${ 90 * s }" ry="${ 24 * s }"/><ellipse cx="${ x + 40 * s }" cy="${ y - 14 * s }" rx="${ 55 * s }" ry="${ 26 * s }"/><ellipse cx="${ x - 45 * s }" cy="${ y - 6 * s }" rx="${ 45 * s }" ry="${ 18 * s }"/>` )
		.join( '' ) }</g>`;

const pine = ( x, y, h, c = '#1f3b2d' ) =>
	`<path d="M${ x } ${ y - h } L${ x - h * 0.28 } ${ y - h * 0.45 } L${ x - h * 0.12 } ${ y - h * 0.45 } L${ x - h * 0.34 } ${ y } L${ x + h * 0.34 } ${ y } L${ x + h * 0.12 } ${ y - h * 0.45 } L${ x + h * 0.28 } ${ y - h * 0.45 } Z" fill="${ c }"/>`;

// Rounded bar lines that read as text.
const lines = ( x, y, widths, gap = 22, h = 10, c = '#cbd5e1' ) =>
	widths.map( ( w, i ) => `<rect x="${ x }" y="${ y + i * gap }" width="${ w }" height="${ h }" rx="${ h / 2 }" fill="${ c }"/>` ).join( '' );

const phone = ( x, y, w, h, screen, body = '#111827' ) =>
	`<g filter="url(#shadow)"><rect x="${ x }" y="${ y }" width="${ w }" height="${ h }" rx="${ w * 0.13 }" fill="${ body }"/></g>
	<svg x="${ x + 12 }" y="${ y + 12 }" width="${ w - 24 }" height="${ h - 24 }" viewBox="0 0 ${ w - 24 } ${ h - 24 }"><rect width="${ w - 24 }" height="${ h - 24 }" rx="${ w * 0.1 }" fill="#fff"/>${ screen( w - 24, h - 24 ) }</svg>
	<rect x="${ x + w / 2 - 34 }" y="${ y + 20 }" width="68" height="16" rx="8" fill="${ body }"/>`;

const browser = ( x, y, w, h, page, bar = '#f1f5f9' ) =>
	`<g filter="url(#shadow)"><rect x="${ x }" y="${ y }" width="${ w }" height="${ h }" rx="14" fill="#fff"/></g>
	<path d="M${ x } ${ y + 14 } a14 14 0 0 1 14 -14 h${ w - 28 } a14 14 0 0 1 14 14 v30 h-${ w } z" fill="${ bar }"/>
	<circle cx="${ x + 22 }" cy="${ y + 22 }" r="6" fill="#ff5f57"/><circle cx="${ x + 42 }" cy="${ y + 22 }" r="6" fill="#febc2e"/><circle cx="${ x + 62 }" cy="${ y + 22 }" r="6" fill="#28c840"/>
	<rect x="${ x + 90 }" y="${ y + 13 }" width="${ w * 0.5 }" height="18" rx="9" fill="#fff"/>
	<svg x="${ x }" y="${ y + 44 }" width="${ w }" height="${ h - 44 }" viewBox="0 0 ${ w } ${ h - 44 }">${ page( w, h - 44 ) }</svg>`;

// A room seen straight on: wall, floor, skirting, an optional window.
const room = ( { wall, wall2 = wall, floor, floor2 = floor, horizon = 520, window: win, body } ) =>
	svg(
		lin( 'wall', [ wall, wall2 ] ) + lin( 'floor', [ floor, floor2 ] ) + lin( 'light', [ '#ffffff', '#ffffff00' ], 1, 1 ),
		`<rect width="${ W }" height="${ H }" fill="url(#wall)"/>
		${ win ? win : '' }
		<rect y="${ horizon }" width="${ W }" height="${ H - horizon }" fill="url(#floor)"/>
		<rect y="${ horizon - 6 }" width="${ W }" height="8" fill="#000" opacity=".08"/>
		${ body }`
	);

const windowFrame = ( x, y, w, h, sky = [ '#bfe3ff', '#f3fbff' ], frame = '#ffffff' ) =>
	`<defs>${ lin( 'win' + x, sky ) }</defs><rect x="${ x }" y="${ y }" width="${ w }" height="${ h }" fill="url(#win${ x })"/>
	<g stroke="${ frame }" stroke-width="12" fill="none"><rect x="${ x }" y="${ y }" width="${ w }" height="${ h }"/><line x1="${ x + w / 2 }" y1="${ y }" x2="${ x + w / 2 }" y2="${ y + h }"/><line x1="${ x }" y1="${ y + h * 0.45 }" x2="${ x + w }" y2="${ y + h * 0.45 }"/></g>`;

const plant = ( x, y, s = 1, pot = '#e7dccb', leaf = '#3f7d4f' ) => {
	let leaves = '';
	for ( let i = 0; i < 9; i++ ) {
		const a = -150 + i * 15;
		leaves += `<ellipse cx="${ x }" cy="${ y - 70 * s }" rx="${ 14 * s }" ry="${ 60 * s }" fill="${ leaf }" opacity="${ 0.75 + ( i % 3 ) * 0.08 }" transform="rotate(${ a + 90 } ${ x } ${ y - 20 * s })"/>`;
	}
	return `${ leaves }<path d="M${ x - 34 * s } ${ y - 30 * s } h${ 68 * s } l-${ 8 * s } ${ 60 * s } h-${ 52 * s } z" fill="${ pot }"/>`;
};

const sofa = ( x, y, w, c, c2 ) =>
	`<g filter="url(#shadow)">
		<rect x="${ x }" y="${ y }" width="${ w }" height="120" rx="26" fill="${ c2 }"/>
		<rect x="${ x - 20 }" y="${ y + 60 }" width="60" height="120" rx="24" fill="${ c }"/>
		<rect x="${ x + w - 40 }" y="${ y + 60 }" width="60" height="120" rx="24" fill="${ c }"/>
		<rect x="${ x + 20 }" y="${ y + 90 }" width="${ w - 40 }" height="80" rx="16" fill="${ c }"/>
	</g>
	<rect x="${ x + 10 }" y="${ y + 180 }" width="10" height="24" fill="#3b2f2a"/><rect x="${ x + w - 20 }" y="${ y + 180 }" width="10" height="24" fill="#3b2f2a"/>`;

const frameArt = ( x, y, w, h, colours ) =>
	`<rect x="${ x }" y="${ y }" width="${ w }" height="${ h }" fill="#fff" stroke="#2b2b2b" stroke-width="6"/>
	${ colours.map( ( c, i ) => `<circle cx="${ x + w * ( 0.3 + i * 0.22 ) }" cy="${ y + h * ( 0.45 + ( i % 2 ) * 0.15 ) }" r="${ w * 0.16 }" fill="${ c }" opacity=".85"/>` ).join( '' ) }`;

const pendant = ( x, len, c = '#1f2937' ) =>
	`<line x1="${ x }" y1="0" x2="${ x }" y2="${ len }" stroke="#1f2937" stroke-width="3"/><path d="M${ x - 36 } ${ len + 40 } Q${ x } ${ len - 10 } ${ x + 36 } ${ len + 40 } Z" fill="${ c }"/><ellipse cx="${ x }" cy="${ len + 44 }" rx="26" ry="8" fill="#fff6d6"/>`;

/* -------------------------------------------------------------- scenes */

const scenes = {
	// Sunrise over a sea of clouds.
	'above-the-clouds': () =>
		svg(
			lin( 'sky', [ '#2e3a73', '#c85f86', '#ffb36b', '#ffe3a8' ] ) + rad( 'sun', '#fff6d8', '#ffcf8a' ),
			`<rect width="${ W }" height="${ H }" fill="url(#sky)"/>
			<circle cx="640" cy="470" r="230" fill="url(#sun)"/><circle cx="640" cy="470" r="56" fill="#fff4cf"/>
			<path d="M40 480 L190 300 L250 360 L330 250 L470 470Z" fill="#4b3f6b"/><path d="M330 250 L300 300 L320 296 L338 312 L352 290Z" fill="#fde7ef"/>
			<g filter="url(#blur8)">${ clouds( [ [ 120, 520, 2.4 ], [ 420, 560, 2.8 ], [ 760, 540, 2.6 ], [ 980, 580, 2.2 ] ], '#ffe7d6', 1 ) }</g>
			<rect y="560" width="${ W }" height="${ H - 560 }" fill="#ffe7d6"/>
			${ clouds( [ [ 80, 650, 2.6 ], [ 360, 690, 3 ], [ 700, 660, 2.8 ], [ 960, 700, 2.6 ] ], '#ffffff', 0.95 ) }`
		),

	// Pink first light on a snowy peak.
	'alpine-dawn': () =>
		svg(
			lin( 'sky', [ '#6a8fd0', '#c7b8e6', '#ffd3c4' ] ) + lin( 'snow', [ '#ffffff', '#dfe7f5' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#sky)"/>
			<path d="M0 520 L220 330 L330 400 L520 140 L700 380 L820 300 L1000 460 L1000 750 L0 750Z" fill="#8b8fb8"/>
			<path d="M520 140 L455 240 L495 228 L520 262 L556 226 L600 246Z M220 330 L188 372 L214 366 L240 382 L262 360Z" fill="#ffe9ef"/>
			<path d="${ ridge( 560, 90, 18, 3 ) }" fill="url(#snow)"/>
			<path d="${ ridge( 640, 50, 26, 9 ) }" fill="#eef3fb"/>
			${ [ 60, 120, 170, 820, 880, 940 ].map( ( x, i ) => pine( x, 700 + ( i % 2 ) * 20, 150 + ( i % 3 ) * 30 ) ).join( '' ) }`
		),

	// Red peaks mirrored in still water.
	'glass-lake': () => {
		const peaks = `<path d="M0 420 L140 250 L230 320 L370 160 L500 330 L620 210 L780 360 L880 260 L1000 340 L1000 420Z" fill="#b4533a"/>
			<path d="M0 420 L120 330 L260 380 L420 300 L600 400 L760 330 L900 390 L1000 360 L1000 420Z" fill="#7a3324"/>`;
		return svg(
			lin( 'sky', [ '#9cc9e4', '#f6e2c7' ] ) + lin( 'lake', [ '#3f7f86', '#1f4c57' ] ),
			`<rect width="${ W }" height="420" fill="url(#sky)"/>
			${ clouds( [ [ 200, 110, 1.2 ], [ 760, 80, 1.5 ] ] ) }
			${ peaks }
			<rect y="420" width="${ W }" height="${ H - 420 }" fill="url(#lake)"/>
			<g transform="translate(0 840) scale(1 -1)" opacity=".38">${ peaks }</g>
			<g fill="#fff" opacity=".22"><rect x="120" y="470" width="260" height="3"/><rect x="560" y="520" width="340" height="3"/><rect x="300" y="600" width="200" height="3"/><rect x="700" y="660" width="180" height="3"/></g>`
		);
	},

	// A waterfall between basalt columns.
	'the-falls': () => {
		let cols = '';
		seed = 41;
		for ( let x = 0; x < W; x += 46 ) {
			if ( x > 380 && x < 600 ) {
				continue;
			}
			const top = 80 + rnd() * 160;
			cols += `<rect x="${ x }" y="${ f( top ) }" width="44" height="${ H }" fill="${ [ '#2f3437', '#3b4246', '#262a2c' ][ Math.floor( rnd() * 3 ) ] }"/>`;
		}
		let falls = '';
		for ( let i = 0; i < 14; i++ ) {
			falls += `<rect x="${ 410 + i * 13 }" y="120" width="${ 6 + ( i % 3 ) * 4 }" height="560" fill="#fff" opacity="${ 0.55 + ( i % 4 ) * 0.1 }"/>`;
		}
		return svg(
			lin( 'sky', [ '#cfdde4', '#eef3f5' ] ) + lin( 'pool', [ '#5d8b8a', '#2c4f52' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#sky)"/>
			<rect x="380" y="120" width="230" height="${ H }" fill="#4e5a5e"/>
			${ cols }
			<path d="M0 120 Q200 60 380 120 L380 160 L0 170Z M610 120 Q800 70 1000 110 L1000 170 L610 160Z" fill="#5d8a4f"/>
			${ falls }
			<rect y="640" width="${ W }" height="${ H - 640 }" fill="url(#pool)"/>
			<g filter="url(#blur20)"><ellipse cx="500" cy="650" rx="260" ry="70" fill="#fff" opacity=".85"/></g>`
		);
	},

	// A desk lit by neon tubes at night.
	'neon-studio': () =>
		svg(
			lin( 'bg', [ '#140b2e', '#2a0f45' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<g filter="url(#glow)" fill="none" stroke-linecap="round" stroke-width="10">
				<path d="M140 120 h260" stroke="#ff4fd8"/><path d="M140 120 v160" stroke="#ff4fd8"/>
				<circle cx="700" cy="210" r="90" stroke="#36f1ff"/><path d="M640 210 h120" stroke="#36f1ff"/>
				<path d="M840 90 l60 60 l-60 60" stroke="#ffe14d"/>
			</g>
			<g filter="url(#blur20)" opacity=".5"><ellipse cx="500" cy="470" rx="420" ry="80" fill="#ff4fd8"/></g>
			<rect x="300" y="250" width="400" height="230" rx="14" fill="#0b0b14" stroke="#36f1ff" stroke-width="4"/>
			<rect x="322" y="272" width="356" height="186" rx="6" fill="#1d1340"/>
			${ lines( 345, 295, [ 210, 160, 260, 120, 190 ], 30, 12, '#7c5cff' ) }
			<rect x="480" y="480" width="40" height="50" fill="#0b0b14"/>
			<rect x="0" y="530" width="${ W }" height="${ H - 530 }" fill="#0b0716"/>
			<rect x="60" y="530" width="880" height="16" fill="#3a2366"/>
			<rect x="380" y="556" width="240" height="22" rx="6" fill="#241544"/>
			<circle cx="780" cy="560" r="26" fill="#ff4fd8" opacity=".85"/>`
		),

	// A banking app on a phone.
	'pocket-bank': () =>
		svg(
			lin( 'bg', [ '#d9f5ea', '#b7e8d6' ] ) + lin( 'card', [ '#10b981', '#047857' ], 1, 1 ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<circle cx="180" cy="160" r="110" fill="#fff" opacity=".45"/><circle cx="860" cy="620" r="160" fill="#fff" opacity=".35"/>
			${ phone( 360, 60, 290, 640, ( w ) => `
				<rect x="20" y="60" width="${ w - 40 }" height="150" rx="20" fill="url(#card)"/>
				${ lines( 40, 90, [ 90 ], 0, 10, '#a7f3d0' ) }
				<rect x="40" y="120" width="160" height="26" rx="8" fill="#fff"/>
				${ lines( 40, 170, [ 120 ], 0, 8, '#a7f3d0' ) }
				${ [ 0, 1, 2, 3 ].map( ( i ) => `<circle cx="${ 50 + i * 60 }" cy="250" r="20" fill="#ecfdf5" stroke="#10b981" stroke-width="3"/>` ).join( '' ) }
				${ [ 0, 1, 2, 3, 4 ].map( ( i ) => `<rect x="20" y="${ 300 + i * 56 }" width="${ w - 40 }" height="44" rx="12" fill="#f8fafc"/><circle cx="44" cy="${ 322 + i * 56 }" r="12" fill="${ [ '#fbbf24', '#60a5fa', '#f472b6', '#34d399', '#a78bfa' ][ i ] }"/>${ lines( 66, 316 + i * 56, [ 90 ], 0, 10, '#cbd5e1' ) }<rect x="${ w - 86 }" y="${ 316 + i * 56 }" width="48" height="12" rx="6" fill="#94a3b8"/>` ).join( '' ) }
			` ) }`
		),

	// An online gallery in a browser window.
	'gallery-os': () =>
		svg(
			lin( 'bg', [ '#efe6da', '#e2d5c3' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			${ browser( 110, 90, 780, 560, ( w ) => {
				const cs = [ '#e76f51', '#2a9d8f', '#e9c46a', '#264653', '#f4a261', '#8ab17d', '#b5838d', '#457b9d' ];
				let g = `<rect width="${ w }" height="600" fill="#fff"/>${ lines( 40, 30, [ 180 ], 0, 16, '#1f2937' ) }${ lines( 40, 62, [ 300 ], 0, 10, '#cbd5e1' ) }`;
				cs.forEach( ( c, i ) => {
					const x = 40 + ( i % 4 ) * 178;
					const y = 100 + Math.floor( i / 4 ) * 200;
					g += `<rect x="${ x }" y="${ y }" width="160" height="150" rx="8" fill="#f5f0e8"/><circle cx="${ x + 80 }" cy="${ y + 70 }" r="${ 34 + ( i % 3 ) * 8 }" fill="${ c }"/>${ lines( x, y + 162, [ 110 ], 0, 9, '#94a3b8' ) }`;
				} );
				return g;
			} ) }`
		),

	// A palette-led brand: blocks of colour.
	'colour-field': () =>
		svg(
			'',
			`<rect width="${ W }" height="${ H }" fill="#f3ede4"/>
			<rect x="70" y="70" width="500" height="380" fill="#d1495b"/>
			<rect x="590" y="70" width="340" height="230" fill="#edae49"/>
			<rect x="590" y="320" width="340" height="360" fill="#00798c"/>
			<rect x="70" y="470" width="240" height="210" fill="#30638e"/>
			<rect x="330" y="470" width="240" height="210" fill="#003d5b"/>
			<circle cx="320" cy="260" r="110" fill="#f3ede4" opacity=".9"/>`
		),

	// Wireframes sketched on paper.
	'wireframe-kit': () =>
		svg(
			lin( 'bg', [ '#dbe4f0', '#c6d3e6' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			${ [ [ 90, 110, -4 ], [ 520, 150, 3 ] ]
				.map(
					( [ x, y, r ] ) => `<g transform="rotate(${ r } ${ x + 200 } ${ y + 260 })" filter="url(#shadow)">
				<rect x="${ x }" y="${ y }" width="400" height="520" fill="#fdfdfb"/>
				<g fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="${ x > 300 ? '0' : '8 6' }">
					<rect x="${ x + 30 }" y="${ y + 30 }" width="340" height="40" rx="6"/>
					<rect x="${ x + 30 }" y="${ y + 90 }" width="340" height="170"/><path d="M${ x + 30 } ${ y + 90 } L${ x + 370 } ${ y + 260 } M${ x + 370 } ${ y + 90 } L${ x + 30 } ${ y + 260 }"/>
					<rect x="${ x + 30 }" y="${ y + 280 }" width="160" height="110"/><rect x="${ x + 210 }" y="${ y + 280 }" width="160" height="110"/>
					<rect x="${ x + 30 }" y="${ y + 410 }" width="120" height="40" rx="20"/>
				</g>
				${ lines( x + 30, y + 470, [ 300, 220 ], 18, 6, '#94a3b8' ) }
			</g>`
				)
				.join( '' ) }
			<g transform="rotate(32 820 640)"><rect x="660" y="630" width="300" height="20" fill="#f59e0b"/><path d="M960 630 l30 10 l-30 10z" fill="#fcd9a8"/><rect x="640" y="630" width="20" height="20" fill="#f472b6"/></g>`
		),

	// A shorter checkout in a browser window.
	'checkout-redesign': () =>
		svg(
			lin( 'bg', [ '#fde7d9', '#f9c9b0' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			${ browser( 90, 80, 820, 590, ( w ) => `
				<rect width="${ w }" height="560" fill="#fff"/>
				<rect x="40" y="40" width="340" height="300" rx="14" fill="#fff1e6"/>
				<path d="M120 280 q90 -160 180 0z" fill="#f97316"/><circle cx="210" cy="150" r="40" fill="#fdba74"/>
				${ lines( 40, 370, [ 220, 140 ], 28, 14, '#1f2937' ) }
				${ lines( 440, 50, [ 160 ], 0, 16, '#1f2937' ) }
				${ [ 0, 1, 2, 3 ].map( ( i ) => `<rect x="440" y="${ 100 + i * 64 }" width="${ i === 2 ? 160 : 340 }" height="44" rx="10" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>${ i === 2 ? `<rect x="620" y="${ 100 + i * 64 }" width="160" height="44" rx="10" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>` : '' }` ).join( '' ) }
				<rect x="440" y="370" width="340" height="56" rx="12" fill="#16a34a"/>${ lines( 560, 392, [ 100 ], 0, 12, '#dcfce7' ) }
				<g fill="none" stroke="#16a34a" stroke-width="4"><circle cx="460" cy="470" r="12"/><path d="M454 470 l5 5 l8 -9"/></g>${ lines( 486, 464, [ 180 ], 0, 10, '#94a3b8' ) }
			` ) }`
		),

	// A live logistics dashboard.
	'pulse-dashboard': () =>
		svg(
			lin( 'bg', [ '#0b1220', '#111c33' ] ) + lin( 'area', [ '#38bdf8aa', '#38bdf800' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<rect x="40" y="40" width="160" height="670" rx="16" fill="#131f38"/>
			${ lines( 66, 80, [ 100, 80, 110, 90, 70 ], 46, 12, '#334155' ) }
			${ [ 0, 1, 2 ].map( ( i ) => `<rect x="${ 230 + i * 250 }" y="40" width="230" height="120" rx="16" fill="#131f38"/>${ lines( 254 + i * 250, 66, [ 80 ], 0, 10, '#475569' ) }<rect x="${ 254 + i * 250 }" y="96" width="${ 110 + i * 20 }" height="30" rx="8" fill="${ [ '#38bdf8', '#a78bfa', '#34d399' ][ i ] }"/>` ).join( '' ) }
			<rect x="230" y="180" width="730" height="320" rx="16" fill="#131f38"/>
			<path d="M260 440 C340 380 400 420 470 350 S600 300 660 340 S780 240 930 260 L930 470 L260 470Z" fill="url(#area)"/>
			<path d="M260 440 C340 380 400 420 470 350 S600 300 660 340 S780 240 930 260" fill="none" stroke="#38bdf8" stroke-width="5"/>
			<rect x="230" y="520" width="355" height="190" rx="16" fill="#131f38"/>
			${ [ 0, 1, 2, 3, 4, 5 ].map( ( i ) => `<rect x="${ 262 + i * 50 }" y="${ 680 - ( 40 + ( ( i * 37 ) % 100 ) ) }" width="30" height="${ 40 + ( ( i * 37 ) % 100 ) }" rx="6" fill="#a78bfa"/>` ).join( '' ) }
			<rect x="605" y="520" width="355" height="190" rx="16" fill="#131f38"/>
			<circle cx="700" cy="615" r="60" fill="none" stroke="#1e293b" stroke-width="22"/><circle cx="700" cy="615" r="60" fill="none" stroke="#34d399" stroke-width="22" stroke-dasharray="260 400" transform="rotate(-90 700 615)"/>
			${ lines( 800, 580, [ 120, 90, 110 ], 28, 10, '#475569' ) }`
		),

	// A night-mode reading app.
	'after-hours': () =>
		svg(
			lin( 'bg', [ '#1e1b4b', '#0f172a' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<circle cx="820" cy="150" r="70" fill="#fef3c7"/><circle cx="850" cy="130" r="64" fill="#1e1b4b"/>
			${ Array.from( { length: 40 }, ( _, i ) => {
				seed = 300 + i;
				return `<circle cx="${ f( rnd() * W ) }" cy="${ f( rnd() * 380 ) }" r="${ f( rnd() * 1.8 + 0.5 ) }" fill="#fff" opacity=".7"/>`;
			} ).join( '' ) }
			${ phone( 370, 70, 270, 620, ( w, h ) => `
				<rect width="${ w }" height="${ h }" rx="27" fill="#18181b"/>
				${ lines( 26, 70, [ 140 ], 0, 16, '#fbbf24' ) }
				${ lines( 26, 116, [ 190, 200, 170, 196, 120, 0, 186, 200, 150, 194, 176, 90, 0, 200, 160, 190 ], 26, 9, '#52525b' ) }
			`, '#000' ) }`
		),

	// A clean beauty label: bottles and jars.
	'powder-co': () =>
		svg(
			lin( 'bg', [ '#fbe4e4', '#f5cfd2' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<rect y="520" width="${ W }" height="${ H - 520 }" fill="#efbfc4"/>
			<g filter="url(#shadow)">
				<rect x="250" y="250" width="130" height="280" rx="24" fill="#fff8f6"/><rect x="285" y="190" width="60" height="70" rx="8" fill="#d9a5a8"/>
				<rect x="420" y="180" width="110" height="350" rx="18" fill="#c97b84"/><rect x="452" y="130" width="46" height="60" rx="6" fill="#fff8f6"/>
				<rect x="570" y="390" width="190" height="140" rx="30" fill="#fff8f6"/><rect x="570" y="370" width="190" height="40" rx="14" fill="#e8b4b8"/>
			</g>
			${ lines( 275, 360, [ 80, 56 ], 20, 8, '#d9a5a8' ) }${ lines( 442, 330, [ 66, 46 ], 20, 8, '#fff1ee' ) }${ lines( 610, 450, [ 110 ], 0, 8, '#d9a5a8' ) }
			<circle cx="140" cy="140" r="60" fill="#fff" opacity=".4"/>`
		),

	// A mural made of a hundred triangles.
	'street-mural': () => {
		seed = 77;
		const pal = [ '#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#073b4c', '#f78c6b', '#9b5de5' ];
		let tris = '';
		const n = 10;
		const m = 8;
		for ( let i = 0; i < n; i++ ) {
			for ( let j = 0; j < m; j++ ) {
				const x = ( i * W ) / n;
				const y = ( j * H ) / m;
				const w = W / n;
				const h = H / m;
				const c1 = pal[ Math.floor( rnd() * pal.length ) ];
				const c2 = pal[ Math.floor( rnd() * pal.length ) ];
				tris += `<path d="M${ x } ${ y } L${ x + w } ${ y } L${ x } ${ y + h }Z" fill="${ c1 }"/><path d="M${ x + w } ${ y } L${ x + w } ${ y + h } L${ x } ${ y + h }Z" fill="${ c2 }"/>`;
			}
		}
		return svg(
			'',
			`${ tris }
			<g opacity=".92">
				<path d="M500 120 L660 220 L700 400 L600 560 L500 620 L400 560 L300 400 L340 220Z" fill="#f4a261"/>
				<path d="M500 120 L580 260 L500 330 L420 260Z" fill="#e76f51"/>
				<path d="M420 260 L500 330 L500 470 L380 410Z M580 260 L500 330 L500 470 L620 410Z" fill="#e9c46a"/>
				<path d="M450 470 L500 520 L550 470 L500 560Z" fill="#264653"/>
				<circle cx="450" cy="330" r="16" fill="#264653"/><circle cx="550" cy="330" r="16" fill="#264653"/>
			</g>
			<rect y="${ H - 60 }" width="${ W }" height="60" fill="#3d3d3d"/>`
		);
	},

	// Autumn light on a stairway.
	'mustard-knit': () => {
		let steps = '';
		for ( let i = 0; i < 9; i++ ) {
			steps += `<rect x="${ 120 + i * 70 }" y="${ 680 - i * 62 }" width="${ W }" height="62" fill="${ i % 2 ? '#c9b8a4' : '#d8c8b4' }"/>`;
		}
		return svg(
			lin( 'wall', [ '#efe3d0', '#e0cfb6' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#wall)"/>
			<path d="M640 0 L1000 0 L1000 420 Z" fill="#fff4d6" opacity=".5"/>
			${ steps }
			<g transform="translate(470 250)">
				<circle cx="0" cy="0" r="38" fill="#3b2a22"/>
				<path d="M-60 60 q60 -30 120 0 l20 170 h-160z" fill="#d6a12b"/>
				<rect x="-50" y="228" width="40" height="150" fill="#2f3b4b"/><rect x="10" y="228" width="40" height="150" fill="#2f3b4b"/>
			</g>`
		);
	},

	// A street portrait against a yellow wall.
	'yellow-wall': () =>
		svg(
			lin( 'wall', [ '#ffd23f', '#f7b801' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#wall)"/>
			<g opacity=".12" fill="#000">${ Array.from( { length: 12 }, ( _, i ) => `<rect x="0" y="${ i * 64 }" width="${ W }" height="2"/>` ).join( '' ) }</g>
			<ellipse cx="560" cy="700" rx="260" ry="40" fill="#000" opacity=".15"/>
			<g transform="translate(500 200)">
				<path d="M-150 520 q0 -260 150 -280 q150 20 150 280z" fill="#1d3557"/>
				<rect x="-30" y="140" width="60" height="70" fill="#8d5524"/>
				<ellipse cx="0" cy="90" rx="78" ry="92" fill="#a0673b"/>
				<path d="M-82 70 q10 -110 82 -110 q90 0 84 110 q-20 -70 -84 -64 q-60 -6 -82 64z" fill="#2b1d14"/>
			</g>`
		),

	// White curves of a building against the sky.
	'soft-curves': () => {
		let bands = '';
		for ( let i = 0; i < 9; i++ ) {
			bands += `<path d="M${ -100 + i * 40 } ${ H } C ${ 200 + i * 60 } ${ 520 - i * 50 }, ${ 520 + i * 30 } ${ 260 - i * 20 }, ${ W + 100 } ${ 120 + i * 50 }" fill="none" stroke="${ i % 2 ? '#ffffff' : '#e9eef3' }" stroke-width="38"/>`;
		}
		return svg( lin( 'sky', [ '#4f9de0', '#a9d3f5' ] ), `<rect width="${ W }" height="${ H }" fill="url(#sky)"/><g filter="url(#shadow)">${ bands }</g>` );
	},

	// Coffee packaging and a cup.
	'coffee-packaging': () =>
		svg(
			lin( 'bg', [ '#e9dccb', '#d7c3a8' ] ) + lin( 'bag', [ '#c49a6c', '#a87c50' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<rect y="540" width="${ W }" height="${ H - 540 }" fill="#b79a78"/>
			<g filter="url(#shadow)">
				<path d="M240 200 h220 l20 360 h-260z" fill="url(#bag)"/><path d="M240 200 l40 -50 h140 l40 50z" fill="#8c6239"/>
				<path d="M520 230 h200 l18 330 h-236z" fill="#1f2937"/><path d="M520 230 l36 -46 h128 l36 46z" fill="#111827"/>
			</g>
			<rect x="280" y="330" width="160" height="110" rx="10" fill="#f6efe6"/>${ lines( 300, 356, [ 120, 80 ], 26, 12, '#8c6239' ) }
			<circle cx="620" cy="380" r="56" fill="#f59e0b"/>${ lines( 570, 460, [ 100 ], 0, 10, '#f59e0b' ) }
			<g filter="url(#shadow)"><path d="M770 470 h120 l-12 100 h-96z" fill="#fff"/><path d="M890 490 q40 10 0 50" fill="none" stroke="#fff" stroke-width="12"/></g>
			<ellipse cx="830" cy="472" rx="58" ry="10" fill="#6b4226"/>`
		),

	// A café front with a bicycle.
	'cafe-bicycle': () => {
		let stripes = '';
		for ( let i = 0; i < 12; i++ ) {
			stripes += `<path d="M${ 120 + i * 63 } 170 h63 l-8 90 h-47z" fill="${ i % 2 ? '#ffffff' : '#2a9d8f' }"/>`;
		}
		return svg(
			lin( 'wall', [ '#f4ecdf', '#eadcc6' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#wall)"/>
			<rect x="120" y="120" width="760" height="50" fill="#264653"/>${ lines( 380, 138, [ 240 ], 0, 16, '#f4ecdf' ) }
			${ stripes }
			<rect x="160" y="280" width="300" height="330" fill="#a8dadc" opacity=".6" stroke="#264653" stroke-width="10"/>
			<rect x="540" y="280" width="200" height="330" fill="#264653"/><circle cx="715" cy="450" r="8" fill="#e9c46a"/>
			<rect y="610" width="${ W }" height="${ H - 610 }" fill="#9c8f80"/>
			<g fill="none" stroke="#e76f51" stroke-width="10" stroke-linecap="round">
				<circle cx="300" cy="610" r="70"/><circle cx="530" cy="610" r="70"/>
				<path d="M300 610 L380 500 L500 500 L530 610 M380 500 L430 610 L500 500 M370 480 h40 M500 500 l10 -40 h30"/>
			</g>
			${ plant( 820, 610, 1 ) }`
		);
	},

	// A t-shirt on a hanger.
	threadline: () =>
		svg(
			lin( 'bg', [ '#e0f2fe', '#bae6fd' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#bg)"/>
			<rect x="80" y="110" width="840" height="10" rx="5" fill="#64748b"/>
			<path d="M500 120 v30 m0 0 l-150 80 h300z" fill="none" stroke="#475569" stroke-width="6"/>
			<g filter="url(#shadow)">
				<path d="M350 230 l-120 70 l50 110 l70 -40 v300 h300 v-300 l70 40 l50 -110 l-120 -70 q-50 40 -150 40 q-100 0 -150 -40z" fill="#f97316"/>
			</g>
			<path d="M440 232 q60 40 120 0" fill="none" stroke="#c2410c" stroke-width="8"/>
			<circle cx="500" cy="440" r="70" fill="#fff7ed"/><path d="M468 450 q32 44 64 0" fill="none" stroke="#c2410c" stroke-width="8" stroke-linecap="round"/><circle cx="478" cy="420" r="7" fill="#c2410c"/><circle cx="522" cy="420" r="7" fill="#c2410c"/>
			<rect x="640" y="560" width="70" height="40" rx="4" fill="#fff" transform="rotate(-8 675 580)"/>`
		),

	// Coffee, pastries and notebooks on a café table, seen from above.
	'cafe-table': () => {
		let grain = '';
		for ( let i = 0; i < 14; i++ ) {
			grain += `<path d="M0 ${ 30 + i * 52 } q250 ${ ( i % 3 ) * 10 - 10 } 500 0 t500 0" fill="none" stroke="#7a4f2e" stroke-width="2" opacity=".25"/>`;
		}
		return svg(
			lin( 'wood', [ '#b07a4f', '#9a6640' ] ),
			`<rect width="${ W }" height="${ H }" fill="url(#wood)"/>${ grain }
			<g filter="url(#shadow)">
				<rect x="90" y="380" width="320" height="260" rx="8" fill="#fdfaf3" transform="rotate(-8 250 510)"/>
				<circle cx="640" cy="230" r="110" fill="#fff"/>
				<circle cx="330" cy="200" r="80" fill="#f8f4ec"/>
				<path d="M600 470 q120 -90 240 0 q-30 70 -120 70 q-90 0 -120 -70z" fill="#e0a458"/>
			</g>
			<circle cx="640" cy="230" r="78" fill="#5a3825"/><circle cx="640" cy="230" r="40" fill="#c08457" opacity=".6"/>
			<circle cx="330" cy="200" r="56" fill="#3b2417"/>
			<g transform="rotate(-8 250 510)">${ lines( 130, 420, [ 220, 200, 240, 160, 210, 190 ], 32, 6, '#cbd5e1' ) }</g>
			<rect x="430" y="560" width="200" height="12" rx="6" fill="#1f2937" transform="rotate(-30 530 566)"/>
			<path d="M640 470 q60 -40 120 0" fill="none" stroke="#b8732f" stroke-width="6"/>`
		);
	},

	/* ---- rooms ---- */

	'city-apartment': () =>
		room( {
			wall: '#e7e9ec',
			wall2: '#d9dce1',
			floor: '#c8b9a6',
			floor2: '#b6a690',
			window: windowFrame( 560, 70, 360, 400, [ '#c6dcef', '#eef5fb' ], '#f8fafc' ),
			body: `${ sofa( 90, 360, 420, '#9aa3ad', '#8a939d' ) }${ frameArt( 180, 150, 220, 150, [ '#94a3b8', '#e2e8f0' ] ) }
				<ellipse cx="660" cy="640" rx="180" ry="30" fill="#000" opacity=".08"/><rect x="580" y="560" width="160" height="16" rx="6" fill="#4b5563"/><rect x="600" y="576" width="10" height="70" fill="#4b5563"/><rect x="710" y="576" width="10" height="70" fill="#4b5563"/>
				${ plant( 900, 640, 1.2 ) }`,
		} ),

	'open-loft': () => {
		let bricks = '';
		for ( let r = 0; r < 16; r++ ) {
			for ( let c = 0; c < 12; c++ ) {
				bricks += `<rect x="${ c * 92 - ( r % 2 ) * 46 }" y="${ r * 32 }" width="88" height="28" fill="${ [ '#a0533a', '#b5603f', '#94492f' ][ ( r * 7 + c ) % 3 ] }"/>`;
			}
		}
		return room( {
			wall: '#6e3b2a',
			floor: '#8a6a4d',
			floor2: '#6f5239',
			horizon: 540,
			window: `<g>${ bricks }</g>${ windowFrame( 620, 60, 300, 380, [ '#d7e8f5', '#ffffff' ], '#1f2937' ) }`,
			body: `<rect x="120" y="430" width="380" height="20" rx="6" fill="#d6c2a5"/><rect x="140" y="450" width="12" height="130" fill="#1f2937"/><rect x="470" y="450" width="12" height="130" fill="#1f2937"/>
				<rect x="200" y="380" width="60" height="50" rx="10" fill="#f1f5f9"/><circle cx="400" cy="410" r="22" fill="#e9c46a"/>
				${ pendant( 310, 220 ) }${ plant( 580, 600, 1.4, '#ffffff', '#2f6b3f' ) }${ plant( 960, 620, 1 ) }`,
		} );
	},

	'marble-kitchen': () => {
		let veins = '';
		seed = 51;
		for ( let i = 0; i < 9; i++ ) {
			veins += `<path d="M${ 120 + rnd() * 700 } 430 q${ 40 + rnd() * 60 } ${ 40 } ${ 80 + rnd() * 120 } ${ 120 }" fill="none" stroke="#9ca3af" stroke-width="2" opacity=".6"/>`;
		}
		return room( {
			wall: '#f3f1ec',
			floor: '#d6cfc4',
			floor2: '#c5bdb0',
			horizon: 560,
			window: `<rect x="80" y="120" width="840" height="200" fill="#e7e2d8"/>${ [ 0, 1, 2, 3 ].map( ( i ) => `<rect x="${ 90 + i * 208 }" y="130" width="198" height="180" rx="4" fill="#efebe3" stroke="#d6cfc4" stroke-width="3"/><rect x="${ 180 + i * 208 }" y="210" width="18" height="4" rx="2" fill="#a1a1aa"/>` ).join( '' ) }`,
			body: `${ pendant( 330, 90, '#d4a373' ) }${ pendant( 670, 90, '#d4a373' ) }
				<g filter="url(#shadow)"><rect x="110" y="430" width="780" height="40" fill="#f9fafb"/><rect x="130" y="470" width="740" height="200" fill="#3f4a3c"/></g>
				${ veins }
				${ [ 0, 1, 2 ].map( ( i ) => `<rect x="${ 180 + i * 230 }" y="520" width="190" height="120" rx="4" fill="#4b5847"/><rect x="${ 260 + i * 230 }" y="530" width="30" height="5" rx="2" fill="#d4a373"/>` ).join( '' ) }
				<circle cx="260" cy="415" r="16" fill="#f59e0b"/><circle cx="292" cy="418" r="12" fill="#84cc16"/><rect x="620" y="380" width="40" height="50" rx="8" fill="#e5e7eb"/>`,
		} );
	},

	'warm-den': () => {
		let slats = '';
		for ( let i = 0; i < 26; i++ ) {
			slats += `<rect x="${ i * 40 }" y="0" width="30" height="120" fill="${ i % 2 ? '#a0673d' : '#8b5631' }"/>`;
		}
		return room( {
			wall: '#e9d8c4',
			wall2: '#dcc3a5',
			floor: '#7b4a2e',
			floor2: '#5f3721',
			window: `${ slats }<rect y="120" width="${ W }" height="12" fill="#5f3721"/>`,
			body: `<ellipse cx="500" cy="640" rx="400" ry="80" fill="#9c2f2f"/><ellipse cx="500" cy="640" rx="320" ry="56" fill="none" stroke="#e9c46a" stroke-width="8"/>
				<g filter="url(#shadow)"><path d="M160 380 q0 -90 90 -90 h120 q90 0 90 90 v170 h-300z" fill="#c2703d"/></g>
				<rect x="190" y="450" width="240" height="70" rx="20" fill="#d98b52"/>
				<rect x="650" y="300" width="260" height="250" fill="#f3e9dc" stroke="#7b4a2e" stroke-width="10"/>${ [ 0, 1, 2 ].map( ( i ) => `<rect x="${ 670 + i * 80 }" y="${ 330 + ( i % 2 ) * 20 }" width="60" height="${ 180 - ( i % 2 ) * 20 }" fill="${ [ '#264653', '#e76f51', '#2a9d8f' ][ i ] }"/>` ).join( '' ) }
				<circle cx="560" cy="250" r="40" fill="#fff4d6" opacity=".8"/><rect x="556" y="290" width="8" height="260" fill="#3b2a22"/>`,
		} );
	},

	'cognac-sofa': () =>
		room( {
			wall: '#ece6dd',
			wall2: '#e0d7ca',
			floor: '#cdbfae',
			floor2: '#bba996',
			horizon: 540,
			window: `<g opacity=".25" fill="#b8ab98">${ Array.from( { length: 20 }, ( _, i ) => {
				seed = 500 + i;
				return `<ellipse cx="${ f( rnd() * W ) }" cy="${ f( rnd() * 520 ) }" rx="${ f( 40 + rnd() * 80 ) }" ry="${ f( 10 + rnd() * 20 ) }"/>`;
			} ).join( '' ) }</g>`,
			body: `${ sofa( 240, 360, 520, '#a0522d', '#8b4513' ) }<rect x="300" y="410" width="160" height="70" rx="18" fill="#b5652f"/><rect x="540" y="410" width="160" height="70" rx="18" fill="#b5652f"/>
				<ellipse cx="500" cy="680" rx="300" ry="30" fill="#000" opacity=".08"/>`,
		} ),

	'guest-room': () =>
		room( {
			wall: '#f4efe6',
			floor: '#c9a27c',
			floor2: '#b48a63',
			horizon: 560,
			window: `${ windowFrame( 690, 80, 230, 300, [ '#ffe8b8', '#fff8e6' ], '#ffffff' ) }<path d="M690 380 L420 750 L760 750 L920 380Z" fill="#fff4d6" opacity=".45"/>`,
			body: `<rect x="120" y="240" width="440" height="200" rx="10" fill="#a47148"/>
				<g filter="url(#shadow)"><rect x="100" y="420" width="480" height="140" rx="16" fill="#f8fafc"/></g>
				<rect x="100" y="470" width="480" height="90" rx="10" fill="#d6ccc2"/>
				<rect x="150" y="380" width="150" height="70" rx="22" fill="#ffffff"/><rect x="330" y="380" width="150" height="70" rx="22" fill="#ffffff"/>
				<rect x="610" y="470" width="80" height="90" fill="#a47148"/><circle cx="650" cy="440" r="26" fill="#fde68a"/><rect x="646" y="440" width="8" height="30" fill="#78350f"/>`,
		} ),
};

( async () => {
	fs.mkdirSync( out, { recursive: true } );
	const browserApp = await chromium.launch( { channel: 'chrome' } );
	const page = await browserApp.newPage();
	await page.setContent( '<canvas id="c"></canvas>' );

	for ( const [ name, fn ] of Object.entries( scenes ) ) {
		const data = await page.evaluate( async ( markup ) => {
			const img = new Image();
			img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent( markup );
			await img.decode();
			const c = document.getElementById( 'c' );
			c.width = img.width;
			c.height = img.height;
			c.getContext( '2d' ).drawImage( img, 0, 0 );
			return c.toDataURL( 'image/webp', 0.84 );
		}, fn() );
		fs.writeFileSync( `${ out }/${ name }.webp`, Buffer.from( data.split( ',' )[ 1 ], 'base64' ) );
		console.log( name, fs.statSync( `${ out }/${ name }.webp` ).size );
	}

	await browserApp.close();
} )();
