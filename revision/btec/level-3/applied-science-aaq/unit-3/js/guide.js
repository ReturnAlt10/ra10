/* BTEC Applied Science (AAQ) Unit 3 — Principles and Applications of Physics: revision guide (shared guide engine + SciDraw figures).
   Constants: c = 3.00 × 10⁸ m s⁻¹, g = 9.81 N kg⁻¹, c(water) = 4200 J kg⁻¹ K⁻¹. Graphs labelled “illustrative” show typical shapes, not measured data. */
(function () {
  'use strict';
  const { svg: S, h: H, P } = window.BizGuide;
  const D = window.SciDraw;
  const { key, tip, warn, fig, table, ul, example, stats, check, two, steps, cards } = H;
  const formula = (l, e, n) => H.formula(l, e, Array.isArray(n) ? n.join(' · ') : n);

  function setTask() {
    const cmd = S.ladder([['Give / State / Identify – 1–2 marks', 'A definition, a unit, a condition, or a letter for an MCQ (often a circuit symbol or a unit)'], ['Draw / Complete – 1–2 marks', 'A circuit diagram, a ray in a fibre, a standing wave in a pipe – use a ruler and correct symbols'], ['Calculate / Show that – 2–3 marks', 'Equation → substitution → answer with unit. “Show that” needs one more significant figure than given'], ['Explain / Describe – 2–4 marks', 'Link physics ideas step by step; “Devise a plan” wants equipment, measurements and how to calculate the result'], ['Discuss – 6 marks (levels)', 'Use the data in the question, weigh up more than one factor (e.g. seat belts vs air bags) and conclude']], { w: 700, rowH: 46, label: 'Command words' });
    const calc = S.flow([['Choose the equation', 'from the formulae sheet'], ['Convert units', 'kW → W, min → s, g → kg'], ['Substitute', 'show the numbers'], ['Answer', 'unit + sensible sig figs']], { w: 680, label: 'Calculation routine' });
    return `
<div class="guide-aim-hd"><div class="guide-aim-badge">★</div><div><div class="guide-aim-title">The exam: 1 hour, 50 marks</div><div class="guide-aim-subtitle">Six questions across waves, motion and electricity/thermal physics · formulae sheet provided · calculator and ruler needed · g = 9.81 N kg⁻¹</div></div></div>
${stats([['50', 'marks'], ['60', 'minutes'], ['6', 'questions'], ['1 × 6', 'mark Discuss']])}
${fig(cmd, 'Match the depth of your answer to the command word and the marks.')}
${fig(calc, 'Most marks in Unit 3 are calculations – the working earns marks even if the final answer is wrong.')}
<h4>What the questions look like</h4>
${check(['<strong>Circuit symbols and circuit drawing</strong> – pick the thermistor, LDR or diode; draw an ammeter–voltmeter circuit.', '<strong>Graphs</strong> – read an I–V graph to find resistance; use a velocity–time graph for acceleration and distance.', '<strong>Thermal physics</strong> – ΔQ = mcΔT, kettle times from P = E/t, latent heat with ΔQ = mL.', '<strong>Waves</strong> – standing waves in strings and pipes, v = √(T/µ), refraction, total internal reflection and cladding.', '<strong>A practical plan</strong> – e.g. measuring the acceleration of a trolley or a coefficient of friction.', '<strong>One 6-mark Discuss</strong> – e.g. how well seat belts and air bags protect passengers.'])}
${table(['Marks', 'How it is marked', 'Top answers'], [['1–4', 'One mark per correct point or step', 'Equation, substitution, answer, unit'], ['6 (Discuss)', 'Levels: L1 1–2 · L2 3–4 · L3 5–6', 'Use the numbers given, apply F = Δp/t or energy ideas, compare both sides and reach a supported conclusion']])}
${tip('Write the equation in symbols first, then substitute. Convert to SI units before you substitute: kW → W, minutes → s, cm → m, g → kg, GHz → Hz.')}
${warn('A “Show that” answer must show more precision than the value given – e.g. show that energy ≈ 1.6 × 10⁵ J by writing 0.50 × 4200 × 78 = 163 800 J.')}`;
  }

  /* ───────── A1 ───────── */
  const a1 = () => `
<h4>Features common to waves</h4>
${fig(D.wave({ labels: true, n: 2.5 }), 'Figure A1.1 – A transverse wave: wavelength λ (crest to crest) and amplitude (rest position to crest).')}
${fig(D.longWave(), 'Figure A1.2 – A longitudinal wave: compressions and rarefactions. The wavelength is the distance between two compressions.')}
${table(['Term', 'Meaning', 'Unit'], [['Oscillation', 'Repeated vibration about a rest position', '—'], ['Amplitude', 'Maximum displacement from rest', 'm'], ['Wavelength λ', 'Distance between adjacent points in phase', 'm'], ['Frequency f', 'Waves passing a point per second', 'Hz'], ['Periodic time T', 'Time for one oscillation, T = 1 ÷ f', 's'], ['Wave speed v', 'Distance a wave travels per second, v = fλ', 'm s⁻¹']])}
${formula('Wave equation', 'v = f λ', 'v in m s⁻¹, f in Hz, λ in m')}
${example('Worked example', 'A 2.4 GHz Wi-Fi signal: λ = v ÷ f = 3.00 × 10⁸ ÷ 2.4 × 10⁹ = <strong>0.125 m</strong>.')}
${table(['Transverse', 'Longitudinal'], [['Oscillations perpendicular to energy transfer', 'Oscillations parallel to energy transfer'], ['Crests and troughs', 'Compressions and rarefactions'], ['Light, all EM waves, waves on strings', 'Sound, ultrasound'], ['Can travel through a vacuum (EM waves)', 'Need a medium']])}
<h4>Superposition and diffraction gratings</h4>
${ul(['<strong>Displacement</strong> – how far a point is from its rest position at an instant.', '<strong>Superposition</strong> – where waves meet, displacements add.', '<strong>Coherent</strong> – same frequency and a constant phase difference.', '<strong>Phase difference</strong> – 0° in phase (crest meets crest), 180° antiphase (crest meets trough).', '<strong>Path difference</strong> – whole number of wavelengths → constructive (bright); odd number of half-wavelengths → destructive (dark).'])}
${fig(D.grating(), 'Figure A1.3 – A diffraction grating produces bright lines (orders) where light from all the slits arrives in phase.')}
${two(fig(D.levels({ jumps: [[2, 1], [3, 1], [1, 0]] }), 'Figure A1.4 – Electrons dropping between energy levels emit photons of particular frequencies.'), fig(D.spectrum([[410], [434], [486], [656]], { title: 'hydrogen' }), 'Figure A1.5 – The visible line spectrum of hydrogen (wavelengths in nm). Each element has its own pattern.'))}
${key('Identifying gases', 'Light from a gas discharge tube passes through a diffraction grating. The lines appear at angles that depend on their wavelengths; the pattern is compared with known spectra to identify the element – like a fingerprint.')}
<h4>Stationary waves and resonance</h4>
${ul(['Two waves of the same frequency and amplitude travel in opposite directions (usually a wave and its reflection) and superpose.', '<strong>Nodes</strong> – no movement; <strong>antinodes</strong> – maximum amplitude. Adjacent nodes are λ/2 apart.', 'Only certain frequencies fit – these are the resonant frequencies (harmonics).', 'A stationary wave does not transfer energy along its length.'])}
${fig(D.standing('string', 1, { nodes: true, len: 'L = λ/2' }), 'Figure A1.6 – Fundamental (first harmonic) on a string fixed at both ends.')}
${fig(D.standing('string', 2, { nodes: true }), 'Figure A1.7 – Second harmonic on the same string: two loops, so L = λ and the frequency is twice the fundamental.')}
${two(fig(D.standing('closed', 1, { len: 'L = λ/4' }), 'Figure A1.8 – Pipe closed at one end: node at the closed end, antinode at the open end.'), fig(D.standing('open', 1, { len: 'L = λ/2' }), 'Figure A1.9 – Pipe open at both ends: antinodes at both ends.'))}
${formula('Wave on a string', 'v = √(T ÷ µ)', 'T = tension in N · µ = mass per unit length in kg m⁻¹')}
${example('String calculation', 'T = 72 N, µ = 0.0050 kg m⁻¹: v = √(72 ÷ 0.0050) = <strong>120 m s⁻¹</strong>. For a 0.60 m string, λ = 2L = 1.20 m, so f = 120 ÷ 1.20 = <strong>100 Hz</strong>.')}
${example('Pipe calculation', 'A 0.34 m pipe closed at one end, v = 340 m s⁻¹: λ = 4L = 1.36 m, so f = 340 ÷ 1.36 = <strong>250 Hz</strong>.')}
${cards([['Guitar / violin', 'Strings vibrate; the hollow body resonates and makes the note louder'], ['Wind instruments', 'Air column resonates; opening holes changes the effective length'], ['Tuning', 'Tighter string → faster wave → higher frequency']], 3)}`;

  /* ───────── A2 ───────── */
  const signals = () => D.graph({ w: 600, h: 260, x: [0, 10, 1], y: [-2, 3, 1], noNums: true, grid: false, xl: 'time', yl: 'signal', series: [{ name: 'analogue', pts: Array.from({ length: 101 }, (_, i) => [i / 10, 1.6 + Math.sin(i / 10 * 1.3) * 0.8 + Math.sin(i / 10 * 3.1) * 0.25]), at: [0.1, 2.85, 'start'] }, { name: 'digital', pts: [[0, -1.6], [1, -1.6], [1, -0.4], [3, -0.4], [3, -1.6], [4, -1.6], [4, -0.4], [5, -0.4], [5, -1.6], [7, -1.6], [7, -0.4], [9, -0.4], [9, -1.6], [10, -1.6]], at: [0.1, -0.1, 'start'] }], label: 'Analogue and digital signals' });
  const a2 = () => `
<h4>Refraction</h4>
${formula('Refractive index', 'n = c ÷ v = sin i ÷ sin r', 'c = 3.00 × 10⁸ m s⁻¹ · i in the less dense medium (air)')}
${two(fig(D.refraction({ i: 40, r: 25 }), 'Figure A2.1 – Light slows down entering glass and bends towards the normal.'), fig(D.refraction({ i: 55, fromBelow: true, tir: true, top: 'air', bottom: 'glass' }), 'Figure A2.2 – Total internal reflection: i is greater than the critical angle, so all the light reflects.'))}
${example('Refractive index', 'i = 40°, r = 25°: n = sin 40° ÷ sin 25° = 0.643 ÷ 0.423 = <strong>1.52</strong>. Light in this glass travels at 3.00 × 10⁸ ÷ 1.52 = 1.97 × 10⁸ m s⁻¹.')}
<h4>Total internal reflection</h4>
${check(['Light must be going from a <strong>more</strong> optically dense medium (higher n) to a less dense one.', 'The angle of incidence must be <strong>greater than the critical angle</strong>.'])}
${formula('Critical angle', 'sin C = 1 ÷ n', 'for a material–air boundary')}
${table(['Material', 'n', 'Critical angle (to air)'], [['Water', '1.33', '48.8°'], ['Glass', '1.50', '41.8°'], ['Diamond', '2.42', '24.4°']])}
${fig(D.fibre({}), 'Figure A2.3 – An optical fibre: the light is totally internally reflected at the core–cladding boundary and is guided along the fibre.')}
${key('Why fibres have cladding', '<strong>1.</strong> Cladding has a slightly lower refractive index, so TIR still happens at the core boundary. <strong>2.</strong> It protects the core surface – scratches or grease would let light escape. <strong>3.</strong> It stops light leaking into a neighbouring fibre (cross-talk), keeping signals separate and secure. <strong>4.</strong> It adds strength.')}
${formula('Critical angle with cladding', 'sin C = n(cladding) ÷ n(core)', 'e.g. 1.40 ÷ 1.50 → C = 69.0° – larger than the 41.8° at a glass–air surface')}
${cards([['Medicine', 'Endoscopes for keyhole surgery and diagnosis; light delivered for laser treatment'], ['Communication', 'Broadband and phone networks – high bandwidth, low loss, no electrical interference, secure'], ['Engineering', 'Borescopes to inspect engines and pipes; sensors in bridges and buildings; decorative lighting']], 3)}
<h4>Analogue and digital signals</h4>
${fig(signals(), 'Figure A2.4 – An analogue signal varies continuously; a digital signal has only two levels (0 and 1).')}
${table(['Analogue', 'Digital'], [['Any value in a range', 'Only two values (0 / 1)'], ['Noise is amplified with the signal', 'Can be regenerated – noise removed'], ['Quality falls over distance', 'Same quality after many repeaters'], ['e.g. traditional radio, vinyl', 'e.g. broadband, digital TV, mobile data']])}`;

  /* ───────── A3 ───────── */
  const isq = () => D.graph({ w: 560, h: 300, x: [0, 6, 1], y: [0, 20, 5], xl: 'distance r / m', yl: 'intensity / W m⁻²', series: [{ pts: Array.from({ length: 51 }, (_, i) => { const r = 0.9 + i * 0.1; return [r, 16 / (r * r)]; }).filter(p => p[1] <= 20), smooth: true }], notes: [[1, 16, '16 at 1 m', 12, -10, 12, 'start'], [2, 4, '4 at 2 m', 10, -12, 12, 'start'], [4, 1, '1 at 4 m', 0, -14, 12, 'start']], extra: (X, Y) => [[1, 16], [2, 4], [4, 1]].map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.4" fill="currentColor"/>`).join(''), label: 'Inverse square law' });
  const a3 = () => `
${fig(D.emSpectrum(), 'Figure A3.1 – The electromagnetic spectrum. The regions overlap – there are no sharp boundaries.')}
${ul(['All electromagnetic waves are transverse and travel at <strong>3.00 × 10⁸ m s⁻¹</strong> in a vacuum.', 'From radio to gamma: wavelength decreases, frequency and energy increase.', 'The regions overlap – e.g. the same wavelength may be called an X-ray or a gamma ray depending on its source.'])}
${formula('Inverse square law', 'I = k ÷ r²', 'double the distance → ¼ of the intensity')}
${fig(isq(), 'Figure A3.2 – Illustrative inverse square law: each doubling of distance divides the intensity by 4.')}
${table(['Application', 'Waves used', 'How it works'], [['Satellite communication', 'Microwaves (GHz)', 'Pass through the atmosphere to and from satellites in orbit'], ['GPS positioning', 'Microwaves (about 1.6 GHz)', 'Receiver times signals from at least four satellites; distance = c × time; position by trilateration'], ['Mobile phones', 'Microwaves / radio waves (about 0.7–3.5 GHz)', 'Signals between handsets and a network of masts (cells)'], ['Bluetooth', 'Microwaves (about 2.4 GHz)', 'Low power, short range (about 10 m) – headphones, watches'], ['Wi-Fi', 'Microwaves (2.4 GHz and 5 GHz)', 'Wireless networking with a router; larger range and data rate than Bluetooth'], ['Infrared', 'Infrared', 'Remote controls (line of sight); light in optical fibres']])}
${example('GPS timing', 'A satellite is 2.0 × 10⁷ m away: t = d ÷ c = 2.0 × 10⁷ ÷ 3.00 × 10⁸ = <strong>0.067 s</strong>. An error of only 1 µs in time would give a 300 m error in distance – so GPS satellites carry very accurate clocks.')}`;

  /* ───────── B1 ───────── */
  const vt = () => D.graph({ w: 600, h: 320, x: [0, 40, 5], y: [0, 16, 2], xl: 'time / s', yl: 'velocity / m s⁻¹', series: [{ pts: [[0, 0], [10, 12], [25, 12], [40, 0]] }], extra: (X, Y) => `<path d="M${X(0)} ${Y(0)} L${X(10)} ${Y(12)} L${X(10)} ${Y(0)} Z" fill="${P.blue}" fill-opacity=".14"/><path d="M${X(10)} ${Y(12)} L${X(25)} ${Y(12)} L${X(25)} ${Y(0)} L${X(10)} ${Y(0)} Z" fill="${P.green}" fill-opacity=".14"/><path d="M${X(25)} ${Y(12)} L${X(40)} ${Y(0)} L${X(25)} ${Y(0)} Z" fill="${P.amber}" fill-opacity=".16"/>` + D.t(X(6.6), Y(4), '60 m', { fs: 12 }) + D.t(X(17.5), Y(6), '180 m', { fs: 12 }) + D.t(X(30), Y(4), '90 m', { fs: 12 }), notes: [[0.6, 10, 'a = 1.2 m s⁻²', 0, 0, 12, 'start'], [33, 11, 'a = −0.8 m s⁻²', 0, 0, 12, 'start']], label: 'Velocity–time graph' });
  const b1 = () => `
${table(['Quantity', 'Symbol', 'SI unit', 'Scalar or vector'], [['Distance / displacement', 's', 'm', 'distance scalar; displacement vector'], ['Initial / final velocity', 'u / v', 'm s⁻¹', 'vector'], ['Speed', '—', 'm s⁻¹ (also km s⁻¹, km h⁻¹)', 'scalar'], ['Time', 't', 's', 'scalar'], ['Acceleration', 'a', 'm s⁻²', 'vector']])}
${formula('Speed', 'speed = distance ÷ time', 'average speed = total distance ÷ total time')}
${example('Unit conversion', '108 km h⁻¹ = 108 × 1000 ÷ 3600 = <strong>30 m s⁻¹</strong> (divide by 3.6).')}
${fig(vt(), 'Figure B1.1 – Illustrative velocity–time graph. Gradient = acceleration; area under the graph = distance travelled (60 + 180 + 90 = 330 m).')}
${two(`<h4>Displacement–time graphs</h4>${ul(['Gradient = velocity', 'Straight sloping line = constant velocity', 'Horizontal line = stationary', 'Curve getting steeper = accelerating'])}`, `<h4>Velocity–time graphs</h4>${ul(['Gradient = acceleration, a = (v − u) ÷ t', 'Area under the line = distance travelled', 'Horizontal line = constant velocity', 'Negative gradient = deceleration'])}`)}
${formula('Equations of motion', 's = (u + v)t ÷ 2 · v = u + at · s = ut + ½at² · v² = u² + 2as', 'uniform acceleration only')}
${steps(['List the values you know: s, u, v, a, t (write “?” for the unknown).', 'Pick the equation that contains the unknown and three knowns.', 'Use g = 9.81 m s⁻² for free fall (ignore air resistance unless told).', 'Rearrange, substitute and give the unit.'])}
${example('Braking distance', 'u = 20 m s⁻¹, v = 0, a = −5.0 m s⁻²: v² = u² + 2as → 0 = 400 − 10s → <strong>s = 40 m</strong>.')}
<h4>Acceleration of a trolley down a ramp</h4>
${fig(D.ramp({ gates: true, card: true }), 'Figure B1.2 – Measuring acceleration with a card on the trolley and two light gates connected to a data logger.')}
${steps(['Measure the length of the card on the trolley.', 'Release the trolley from rest at the same point each time.', 'The data logger records the time the card blocks each gate: v = card length ÷ time.', 'It also records the time between the gates; a = (v − u) ÷ t.', 'Repeat three times and take a mean. (Without light gates: time from rest over a measured distance s and use s = ½at².)'])}
${key('Accelerometers', 'Tiny sensors (in phones, fitness trackers and medical devices) that detect changes in velocity in three directions. <strong>Fitness trackers</strong> count the repeated acceleration pattern of each step; <strong>phones</strong> rotate the screen, steady the camera and detect falls; <strong>blood pressure monitors</strong> use motion sensing to check the arm is still and correctly positioned so the reading is valid.')}`;

  /* ───────── B2 ───────── */
  const sky = () => D.graph({ w: 600, h: 320, x: [0, 60, 10], y: [0, 60, 10], xl: 'time / s', yl: 'velocity / m s⁻¹', series: [{ pts: Array.from({ length: 121 }, (_, i) => { const t = i / 2; return [t, t <= 30 ? 55 * (1 - Math.exp(-t / 6)) : 6 + (55 * (1 - Math.exp(-5)) - 6) * Math.exp(-(t - 30) / 1.5)]; }) }], vlines: [[30, 'parachute opens']], notes: [[7, 59, 'terminal velocity 1', 0, 0, 12, 'start'], [45, 6, 'terminal velocity 2', 0, -12, 12, 'middle']], label: 'Skydiver velocity–time' });
  const b2 = () => `
${table(['Law', 'Statement', 'Example'], [['First', 'An object stays at rest or at constant velocity unless a resultant force acts', 'A passenger keeps moving forward when a car brakes suddenly'], ['Second', 'Force = rate of change of momentum; F = ma for constant mass', 'A bigger engine force gives a bigger acceleration'], ['Third', 'If A exerts a force on B, B exerts an equal and opposite force on A', 'Rocket pushes gas backwards; gas pushes the rocket forwards']])}
${two(`<h4>Inertia, mass and weight</h4>${ul(['<strong>Inertia</strong>: resistance to a change in motion – depends on mass.', '<strong>Mass</strong> (kg): amount of matter – the same everywhere.', '<strong>Weight</strong> (N): gravitational force, W = mg, g = 9.81 N kg⁻¹ on Earth.'])}`, `<h4>Friction</h4>${ul(['F = µN, where N is the normal reaction (= weight on a horizontal surface).', '<strong>Static</strong>: F just as the object starts to move.', '<strong>Dynamic</strong>: F to keep it moving at constant velocity (smaller).'])}`)}
${example('Coefficient of friction', 'A 12 kg box needs 47 N to start moving: N = 12 × 9.81 = 117.7 N, µ = 47 ÷ 117.7 = <strong>0.40</strong>.')}
${fig(D.forces([['up', 70, 'normal reaction N'], ['down', 70, 'weight W = mg'], ['right', 90, 'pull F'], ['left', 60, 'friction µN']], { ground: true, label: 'block' }), 'Figure B2.1 – Forces on a block pulled along a horizontal bench. At constant velocity, pull = friction.')}
<h4>Momentum and Newton’s second law</h4>
${formula('Momentum', 'p = mv', 'kg m s⁻¹ · a vector')}
${formula('Force and momentum', 'F = (mv − mu) ÷ t', 'for constant mass this becomes F = ma')}
${example('Catching a ball', 'A 0.16 kg ball at 30 m s⁻¹ stopped in 0.12 s: Δp = 4.8 kg m s⁻¹, F = 4.8 ÷ 0.12 = <strong>40 N</strong>. Pulling the hands back to make t = 0.24 s halves the force to 20 N.')}
${key('Transport: mass and speed', 'Momentum depends on both. A <strong>low-mass vehicle at high speed</strong> (motorbike, car on a motorway) and a <strong>high-mass vehicle at low speed</strong> (lorry, train) can both have very large momentum, so both need large forces or long distances to stop. Braking distances and stopping forces must be planned for both.')}
${cards([['Seat belts', 'Stretch slightly so the passenger stops over a longer time; spread the force across the chest and hips'], ['Air bags', 'Inflate in milliseconds and cushion the head and chest – longer stopping time, force over a larger area'], ['Helmets', 'Foam lining crushes to increase the stopping time of the head; hard shell spreads the force'], ['Crumple zones', 'Front and back deform, increasing collision time and absorbing kinetic energy'], ['Passenger cell', 'Rigid safety cage that does not collapse, so occupants are not crushed']], 3)}
${tip('For every safety feature use the same chain: <em>same change in momentum</em> → <em>longer time</em> → <em>smaller force</em> (F = Δp ÷ t) → <em>less injury</em>.')}
<h4>Balanced forces and terminal velocity</h4>
${fig(sky(), 'Figure B2.2 – Illustrative velocity–time graph for a skydiver. Drag rises with speed until it equals weight (terminal velocity); opening the parachute gives a new, lower terminal velocity.')}
${ul(['Resultant force zero → stationary or constant velocity. Resultant force not zero → acceleration.', '<strong>Vehicles</strong>: top speed is reached when the driving force equals drag + friction; streamlining raises top speed and saves fuel.', '<strong>Parachutes</strong>: a large area gives large drag at low speed – safe landing speed.', '<strong>Objects falling in liquids</strong>: weight is balanced by upthrust + drag; terminal velocity is reached quickly because drag in a liquid is large.'])}`;

  /* ───────── C1 ───────── */
  const iv = (pts, name, xr) => D.graph({ w: 300, h: 260, x: xr || [0, 6, 1], y: [0, 0.6, 0.1], xl: 'p.d. / V', yl: 'current / A', series: [{ pts, smooth: true }], notes: [[(xr || [0, 6])[0] + ((xr || [0, 6])[1] - (xr || [0, 6])[0]) * 0.05, 0.55, name, 0, 0, 12.5, 'start', true]], label: name + ' I–V graph' });
  const c1 = () => `
${fig(D.symbolRow(['cell', 'battery', 'supply', 'switch'], { letters: false }), 'Figure C1.1 – Power sources and a switch.')}
${fig(D.symbolRow(['lamp', 'resistor', 'varres', 'fuse'], { letters: false, names: ['lamp', 'resistor', 'variable resistor', 'fuse'] }), 'Figure C1.2 – Lamp, resistor, variable resistor and fuse.')}
${fig(D.symbolRow(['thermistor', 'ldr', 'diode', 'led'], { letters: false, names: ['thermistor', 'LDR', 'diode', 'LED'] }), 'Figure C1.3 – Thermistor, light-dependent resistor, diode and LED.')}
${fig(D.symbolRow(['photodiode', 'ammeter', 'voltmeter', 'ohmmeter'], { letters: false }), 'Figure C1.4 – Photodiode and the three meters.')}
${table(['Quantity', 'Definition', 'Unit', 'Measured with'], [['Current I', 'Rate of flow of charge', 'amp (A)', 'Ammeter in series'], ['Potential difference V', 'Energy transferred per unit charge', 'volt (V)', 'Voltmeter in parallel'], ['Resistance R', 'Opposition to current, R = V ÷ I', 'ohm (Ω)', 'Ohmmeter (component disconnected)'], ['Power P', 'Energy transferred per second', 'watt (W)', 'P = IV'], ['Energy E', '—', 'joule (J)', 'E = VIt / joulemeter']])}
${fig(D.circuit({ top: ['ammeter', 'lamp'], bottom: ['supply'], across: { name: 'voltmeter', over: 1 }, opts: { supply: { variable: true } } }), 'Figure C1.5 – Circuit to find the resistance of a lamp: variable supply, ammeter in series, voltmeter in parallel with the lamp.')}
${two(fig(iv([[0, 0], [6, 0.5]], 'resistor'), 'Figure C1.6 – Fixed resistor: straight line through the origin (constant R = 6 ÷ 0.5 = 12 Ω).'), fig(iv([[0, 0], [1, 0.2], [2, 0.31], [3, 0.39], [4, 0.45], [5, 0.5], [6, 0.54]], 'filament lamp'), 'Figure C1.7 – Filament lamp: resistance rises as the filament heats up.'))}
${fig(iv([[0, 0], [0.4, 0.002], [0.55, 0.02], [0.65, 0.08], [0.72, 0.2], [0.78, 0.38], [0.82, 0.55]], 'diode', [0, 1, 0.2]), 'Figure C1.8 – Diode (forward direction): almost no current until about 0.6 V, then the current rises steeply. In the reverse direction the current is almost zero.')}
${table(['Component', 'Behaviour', 'Uses'], [['Filament lamp', 'Resistance increases as it gets hotter', 'Lighting (old style), indicator lamps'], ['Diode', 'Current in one direction only', 'Rectifiers, protecting circuits from reversed batteries'], ['Thermistor', 'Resistance falls as temperature rises', 'Thermostats, fire alarms, digital thermometers'], ['LDR', 'Resistance falls as light intensity rises', 'Automatic street lights, night lights'], ['LED', 'Emits light when current flows forwards; efficient', 'Displays, lighting, fibre-optic transmitters'], ['Photodiode', 'Current changes with light falling on it', 'Light sensors, fibre-optic receivers, smoke detectors']])}
${two(`<h4>Series</h4>${ul(['Same current through every component', 'Supply p.d. shared between components', 'Total resistance R = R₁ + R₂ + …'])}`, `<h4>Parallel</h4>${ul(['Same p.d. across each branch', 'Branch currents add up to the total', 'Each branch can be switched separately'])}`)}`;

  /* ───────── C2 + C3 ───────── */
  const app = () => D.graph({ w: 600, h: 300, x: [0, 6, 1], y: [0, 3.2, 0.5], xl: 'appliance', yl: 'energy per day / kWh', xticks: ['', 'kettle', 'shower', 'TV', 'fridge', 'laptop'], series: [{ bars: true, pts: [[1, 0.5], [2, 2.5], [3, 0.3], [4, 0.6], [5, 0.15]] }], label: 'Energy use per day' });
  const c2 = () => `
${formula('Power', 'P = I V', 'W = A × V')}
${formula('Potential difference', 'V = I R', 'V = A × Ω')}
${formula('Power and energy', 'P = E ÷ t', 'W = J ÷ s')}
${formula('Electrical energy', 'E = V I t', 'J = V × A × s')}
${example('Energy from a hairdryer', '230 V, 7.0 A for 5.0 minutes: t = 300 s, E = 230 × 7.0 × 300 = <strong>483 000 J</strong> (4.83 × 10⁵ J).')}
${example('Resistance from a graph', 'If an I–V graph shows 1.2 A at 6.0 V, R = V ÷ I = 6.0 ÷ 1.2 = <strong>5.0 Ω</strong>. For a lamp, R must be worked out at each point – do not use the gradient of the curve.')}
${warn('Resistance is V ÷ I at a point on the graph. For a curved I–V graph (lamp) the gradient of a tangent is not the resistance.')}`;
  const c3 = () => `
${formula('Energy in kilowatt-hours', 'kWh = kW × h', '1 kWh = 1000 W × 3600 s = 3.6 MJ')}
${fig(app(), 'Figure C3.1 – Illustrative daily energy use of some household appliances. High-power heating appliances (showers, kettles) use the most energy even when used only briefly.')}
${table(['Appliance', 'Power', 'Time used', 'Energy'], [['Electric shower', '9.5 kW', '15 min (0.25 h)', '2.4 kWh'], ['Kettle', '3.0 kW', '10 min (0.167 h)', '0.50 kWh'], ['LED TV', '0.10 kW', '3 h', '0.30 kWh'], ['Laptop', '0.050 kW', '3 h', '0.15 kWh']])}
${example('Cost', 'A 2.0 kW oven for 45 min = 2.0 × 0.75 = 1.5 kWh. At an illustrative 25p per kWh, cost = 1.5 × 25 = <strong>37.5p</strong>.')}
<h4>Fuses</h4>
${steps(['Find the normal current: I = P ÷ V (UK mains = 230 V).', 'Choose the smallest standard fuse that is larger than this current (3 A, 5 A or 13 A).', 'If a fault makes the current too large, the fuse wire melts and breaks the circuit – preventing overheating and fire.'])}
${table(['Appliance (230 V)', 'Power', 'Current', 'Fuse'], [['Lamp', '60 W', '0.26 A', '3 A'], ['Microwave', '1.1 kW', '4.8 A', '5 A'], ['Kettle', '2.8 kW', '12.2 A', '13 A']])}`;

  /* ───────── C4 + C5 ───────── */
  const heat = () => D.graph({ w: 620, h: 330, x: [0, 40, 5], y: [-20, 120, 20], xl: 'time / minutes', yl: 'temperature / °C', series: [{ pts: [[0, -10], [0.3, 0], [4.3, 0], [9.3, 100], [36.3, 100], [38, 115]] }], hlines: [[0, ''], [100, '']], notes: [[3, 0, 'melting', 0, -12, 12, 'middle'], [22.8, 100, 'boiling (liquid + gas)', 0, -12, 12, 'middle'], [6.8, 50, 'water warming', 14, 0, 12, 'start']], label: 'Heating curve of water' });
  const c4 = () => `
${table(['Unit', 'Value'], [['1 kilojoule (kJ)', '1000 J = 10³ J'], ['1 megajoule (MJ)', '1 000 000 J = 10⁶ J']])}
${formula('Temperature', 'T(K) = θ(°C) + 273', 'a change of 1 K equals a change of 1 °C')}
${example('Conversions', '−18 °C = −18 + 273 = <strong>255 K</strong>; 373 K = 373 − 273 = <strong>100 °C</strong>.')}
${formula('Specific heat capacity', 'ΔQ = m c ΔT', 'c in J kg⁻¹ K⁻¹; water ≈ 4200, aluminium ≈ 900, copper ≈ 390')}
${example('Kettle time', 'Heating 1.2 kg of water from 20 °C to 100 °C: ΔQ = 1.2 × 4200 × 80 = 403 200 J. A 3.0 kW kettle needs t = E ÷ P = 403 200 ÷ 3000 = <strong>134 s</strong> – longer in practice because energy also heats the kettle and the surroundings.')}
<h4>Measuring specific heat capacity</h4>
${steps(['Measure the mass of the metal block (or liquid) on a balance.', 'Put an electric heater and a thermometer in the holes; wrap the block in insulation.', 'Record the starting temperature. Switch on and record V and I (or use a joulemeter) and time.', 'Record the final temperature. E = VIt and c = E ÷ (mΔT).'])}
${warn('Measured values of c are usually too high: some energy is lost to the surroundings, so more energy is supplied than actually heats the block.')}`;
  const c5 = () => `
${fig(heat(), 'Figure C5.1 – Heating curve for water from −10 °C at a steady rate of heating. The flat sections are changes of state. Times are drawn to scale from the energy needed per kg – melting 334 kJ, warming 0–100 °C 420 kJ, boiling 2260 kJ – so boiling takes about 6.8 times as long as melting.')}
${key('Why the temperature stays constant', 'During melting and boiling, the energy supplied breaks (or weakens) the bonds between particles. It increases their potential energy, not their kinetic energy, so the temperature does not change until the change of state is complete.')}
${formula('Specific latent heat', 'ΔQ = m L', 'L in J kg⁻¹ – energy to change the state of 1 kg at constant temperature')}
${table(['Water', 'Specific latent heat'], [['Fusion (ice ↔ water) at 0 °C', '3.34 × 10⁵ J kg⁻¹'], ['Vaporisation (water ↔ steam) at 100 °C', '2.26 × 10⁶ J kg⁻¹']])}
${example('Melting ice', 'Melting 0.40 kg of ice at 0 °C: ΔQ = 0.40 × 3.34 × 10⁵ = <strong>1.34 × 10⁵ J</strong>.')}
${example('Two steps', 'Ice at 0 °C → water at 20 °C (0.10 kg): melting 0.10 × 3.34 × 10⁵ = 33 400 J; warming 0.10 × 4200 × 20 = 8400 J; total <strong>41 800 J</strong>.')}
<h4>Measuring the specific latent heat of vaporisation</h4>
${steps(['Stand a beaker of water with an immersion heater (known power P) on a top-pan balance.', 'Heat until the water boils steadily, then start the stopclock and note the balance reading.', 'After a measured time t, note the new reading – the difference is the mass m boiled away.', 'L = Pt ÷ m. Heat losses make the value too high; insulating the beaker improves accuracy.'])}
${key('Steam scalds', 'Steam at 100 °C first condenses on the skin, releasing 2.26 × 10⁶ J for every kilogram, and then the hot water cools. Water at 100 °C only gives up the second amount, so steam burns are much worse.')}`;

  window.BIZ_GUIDE_DATA = {
    storeKey: 'ra10-guide-revised-AS3-aaq-u3', unitLabel: 'Unit 3 Guide', aimWord: 'Learning aim', aims: ['A', 'B', 'C'], setTaskTitle: 'The exam',
    titles: { A: 'Understanding waves and optical fibres', B: 'Forces in transportation and Newton’s laws of motion', C: 'Electrical circuits and the transfer of energy' },
    subtitles: { A: 'Wave features, superposition, spectra, stationary waves, refraction, optical fibres, EM communication', B: 'SI units, graphs of motion, equations of motion, friction, momentum, safety features, terminal velocity', C: 'Components and circuits, electrical equations, kWh and fuses, specific heat capacity, latent heat' },
    setTask: setTask,
    topics: {
      A: [{ code: 'A1', name: 'Working with waves', html: a1 }, { code: 'A2', name: 'Principles of optical fibres', html: a2 }, { code: 'A3', name: 'Electromagnetic waves in communication', html: a3 }],
      B: [{ code: 'B1', name: 'Measurement and representation of motion', html: b1 }, { code: 'B2', name: 'Laws of motion', html: b2 }],
      C: [{ code: 'C1', name: 'Use of electrical components', html: c1 }, { code: 'C2', name: 'Equations', html: c2 }, { code: 'C3', name: 'Electrical energy usage', html: c3 }, { code: 'C4', name: 'Energy transfer', html: c4 }, { code: 'C5', name: 'Change of state', html: c5 }]
    },
    gallery: []
  };
})();
