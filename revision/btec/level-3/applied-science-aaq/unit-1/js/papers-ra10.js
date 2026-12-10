/* BTEC Applied Science (AAQ) Unit 1 — RA10 practice papers.
   Written by RA10 in the style of the BTEC exam: 1 hour, 50 marks, six questions (6, 8, 8, 10, 8, 10 marks),
   each set in a context with a drawn figure, table or graph; one 6-mark levels-marked “Discuss” question per paper.
   No Pearson questions are reproduced. Data marked “illustrative” is invented for practice and is not real research data.
   Every calculation in the mark schemes has been checked. */
(function () {
  'use strict';
  const D = window.SciDraw;
  const FIG = window.BIZ_FIGURES = window.BIZ_FIGURES || {};
  const fg = (id, cap, alt, fn) => { FIG[id] = { cap, alt, svg: D.paper(fn) }; return id; };
  const L = (...lines) => lines.join('\n');
  const MC = (stem, opts) => stem + '\n' + opts.map((o, i) => 'ABCD'[i] + '  ' + o).join('\n');
  const MCS = (letter, why) => L('The only correct answer is ' + letter, why || '');
  const ONE = (...a) => L('Award one mark for:', ...a.map(x => '• ' + x));
  const EACH = (max, ...a) => L('Award one mark for each of the following, up to a maximum of ' + max + ' marks:', ...a.map(x => '• ' + x));
  const IND = (...a) => L('Indicative content – credit any other valid biology linked to the context:', ...a.map(x => '• ' + x),
    'Award marks using the 6-mark levels-based descriptors (best fit): Level 1 (1–2) isolated points, little use of the data; Level 2 (3–4) relevant biology with some use of the data and some linked reasoning; Level 3 (5–6) accurate biology applied throughout, data used to support a balanced argument and a supported conclusion.');
  function Q(n, ctx, parts) {
    return parts.map((p, i) => {
      const o = p[4] || {};
      const it = { q: n, sub: p[0], marks: p[1], section: 'Q' + n, ctx: o.ctx || (i === 0 ? ctx : []), text: p[2], ms: { body: p[3], levels: null } };
      if (o.fig) it.fig = o.fig;
      if (o.pts) it.ms.pts = true;
      return it;
    });
  }
  function paper(n, title, blurb, qs) {
    const items = [].concat(...qs);
    const k = 'R' + String(n).padStart(2, '0');
    return { id: 'AS1-' + k, unit: 1, key: k, source: 'ra10', spec: 'ra10', kind: 'exam', code: 'RA10',
      series: 'RA10 Paper ' + n, date: 'RA10 practice paper ' + n, title, blurb, minutes: 60, items, total: items.reduce((s, x) => s + x.marks, 0) };
  }
  const papers = [];

  /* ═════════ Paper 1 ═════════ */
  const p1f1 = fg('as1-p1-f1', 'Figure 1', 'A DNA nucleotide: a circle labelled P (phosphate) joined to a pentagon labelled X (the sugar), which is joined to a rectangle labelled base.', () => D.nucleotide({ letters: [null, 'X'], sugar: '', base: 'base' }));
  const p1f2 = fg('as1-p1-f2', 'Figure 2', 'A bacterial cell with three structures labelled: A = the outer slimy layer around the cell wall (capsule); B = a small loop of DNA in the cytoplasm (plasmid); C = small dots in the cytoplasm (ribosomes).', () => D.bacterium({ labels: 'letters', only: ['capsule', 'plasmid', 'ribosome'] }));
  const p1f3 = fg('as1-p1-f3', 'Figure 3', 'Graph of membrane potential (mV, −90 to +50) against time (ms, 0 to 5). The potential is −70 mV until 0.8 ms, rises steeply to a peak of +40 mV at about 1.5 ms, falls to −70 mV at 2.2 ms, dips to about −82 mV at 2.5 ms and returns to −70 mV by 3.8 ms.', () => D.graph({ w: 600, h: 330, x: [0, 5, 1], y: [-90, 50, 20], xl: 'time / ms', yl: 'membrane potential / mV', grid: 'fine', series: [{ pts: [[0, -70], [0.8, -70], [1.0, -55], [1.3, 0], [1.55, 40], [1.8, 0], [2.2, -70], [2.5, -82], [3.2, -74], [3.8, -70], [5, -70]], smooth: true, k: 0.14 }] }));
  const p1f6 = fg('as1-p1-f6', 'Figure 4', 'Graph of blood glucose concentration (mg per 100 cm³) against time after drinking a glucose solution (0 to 180 minutes). Person A: 90 at 0 min, 140 at 30, 118 at 60, 98 at 90, 92 at 120, 90 at 150 and 180. Person B: 150 at 0 min, 190 at 30, 230 at 60, 250 at 90, 245 at 120, 235 at 150, 225 at 180.', () => D.graph({ w: 620, h: 340, x: [0, 180, 30], y: [60, 260, 20], xl: 'time after glucose drink / minutes', yl: 'blood glucose / mg per 100 cm³', grid: 'fine', legend: true, legendX: 400, legendY: 130, series: [{ name: 'Person A', dots: true, pts: [[0, 90], [30, 140], [60, 118], [90, 98], [120, 92], [150, 90], [180, 90]] }, { name: 'Person B', dots: 'x', pts: [[0, 150], [30, 190], [60, 230], [90, 250], [120, 245], [150, 235], [180, 225]] }] }));
  papers.push(paper(1, 'DNA · bacteria and antibiotics · action potential · enzymes and pH · COPD · blood glucose', 'Nucleotides, prokaryotic cells, nerve impulses, enzyme data, lung tissue and a 6-mark discussion on glucose control.', [
    Q(1, ['Deoxyribonucleic acid (DNA) is a polymer made of nucleotides.', 'Figure 1 shows the structure of a DNA nucleotide.'], [
      ['a', 1, MC('Which of the following does X represent in Figure 1?', ['deoxyribose', 'glucose', 'ribose', 'thymine']), MCS('A (deoxyribose)', 'B is a hexose, not found in nucleotides; C is the sugar in RNA; D is a base, not a sugar.'), { fig: p1f1 }],
      ['b', 1, 'Name the type of bond that joins nucleotides together in a polynucleotide.', ONE('phosphodiester bond (accept covalent bond between phosphate and sugar)')],
      ['c', 2, 'A sample of DNA contains 31% adenine.\nCalculate the percentage of guanine in the sample.', L('Award one mark for each of the following:', '• thymine = 31% so A + T = 62% / C + G = 38% (1)', '• guanine = 19% (1)', 'Award full marks for the correct answer with no working.')],
      ['d', 2, 'Give two differences between the structure of DNA and the structure of RNA.', EACH(2, 'DNA contains deoxyribose, RNA contains ribose (1)', 'DNA contains thymine, RNA contains uracil (1)', 'DNA is double-stranded / a double helix, RNA is single-stranded (1)', 'DNA molecules are much longer (1)')]
    ]),
    Q(2, ['Figure 2 shows a bacterial cell.'], [
      ['a', 1, 'Identify the structure labelled A.', ONE('capsule (accept slime layer)'), { fig: p1f2 }],
      ['b', 1, 'State one function of the structure labelled B.', ONE('carries genes for antibiotic resistance / extra genes that can be passed to other bacteria (accept stores extra genetic information)')],
      ['c', 1, MC('Which of the following describes the structures labelled C?', ['70S ribosomes', '80S ribosomes', 'mesosomes', 'lysosomes']), MCS('A (70S ribosomes)', 'Prokaryotic ribosomes are 70S; 80S ribosomes are in eukaryotic cytoplasm; mesosomes are membrane infoldings; prokaryotes have no lysosomes.')],
      ['d', 3, 'A technician grew two species of bacteria on agar plates. A paper disc soaked in penicillin was placed on each plate.\nAfter 48 hours there was a clear zone 24 mm wide around the disc on the plate of Gram-positive bacteria. There was no clear zone on the plate of Gram-negative bacteria.\nExplain the difference in the results.', EACH(3, 'penicillin prevents the formation of peptidoglycan / cross-links in the cell wall (1)', 'Gram-positive bacteria have a thick, exposed peptidoglycan wall so the cells burst / are killed (1)', 'Gram-negative bacteria have an outer (lipid) membrane that stops penicillin reaching the thin peptidoglycan layer (1)', 'so Gram-negative bacteria keep growing / no clear zone (1)'), { ctx: ['Illustrative results.'] }],
      ['e', 2, 'In an electron micrograph the bacterium is 30 mm long. Its actual length is 2 µm.\nCalculate the magnification of the micrograph.', L('Award one mark for each of the following:', '• 30 mm = 30 000 µm (1)', '• 30 000 ÷ 2 = × 15 000 (1)', 'Award full marks for the correct answer with no working.')]
    ]),
    Q(3, ['Figure 3 shows the changes in potential across the membrane of an axon as an action potential passes one point.'], [
      ['a', 1, 'State the resting potential shown in Figure 3.', ONE('−70 mV (must include negative sign and unit)'), { fig: p1f3 }],
      ['b', 2, 'Calculate the total change in membrane potential between the resting potential and the peak of the action potential.', L('Award one mark for each of the following:', '• +40 − (−70) (1)', '• = 110 mV (1)', 'Allow ECF from (a).')],
      ['c', 2, 'Explain what causes the change in membrane potential between 1.0 ms and 1.5 ms.', EACH(2, 'voltage-gated sodium channels open (1)', 'sodium ions diffuse into the axon (1)', 'so the inside becomes positive / depolarisation (1)')],
      ['d', 3, 'Explain why nerve impulses travel faster along myelinated neurones than along non-myelinated neurones.', EACH(3, 'myelin (sheath) is an (electrical) insulator (1)', 'depolarisation / action potentials only occur at nodes of Ranvier (1)', 'the impulse jumps from node to node (1)', 'this is called saltatory conduction (1)')]
    ]),
    Q(4, ['A student investigated the effect of pH on the activity of an enzyme.', 'The table shows the results (illustrative data).'], [
      ['a', 2, 'Describe how an enzyme–substrate complex forms, using the lock and key model.', EACH(2, 'the substrate has a shape complementary to the active site (1)', 'substrate collides with and fits into / binds to the active site (1)', 'like a key in a lock – only one substrate fits / specific (1)'), { ctx: ['pH: 2 · 4 · 6 · 7 · 8 · 10', 'Rate of reaction / arbitrary units: 5 · 20 · 55 · 62 · 48 · 10'] }],
      ['b', 1, 'State the optimum pH of this enzyme.', ONE('pH 7')],
      ['c', 3, 'Explain why the rate of reaction is low at pH 10.', EACH(3, 'excess OH⁻ ions / high pH affect the bonds in the enzyme (1)', 'ionic and hydrogen bonds holding the tertiary structure are broken (1)', 'the active site changes shape / enzyme is denatured (1)', 'substrate no longer fits so fewer enzyme–substrate complexes form (1)')],
      ['d', 2, 'Explain why the student measured the initial rate of reaction at each pH.', EACH(2, 'at the start the substrate concentration is the same / not limiting (1)', 'later the substrate is used up / product builds up, so the rate slows (1)', 'so the results are a fair comparison of pH only (1)')],
      ['e', 2, 'Calculate the percentage decrease in the rate of reaction when the pH increases from 7 to 8.\nGive your answer to 3 significant figures.', L('Award one mark for each of the following:', '• (62 − 48) ÷ 62 × 100 (1)', '• = 22.6% (1)', 'Award full marks for the correct answer with no working.')]
    ]),
    Q(5, ['The lungs are lined by different types of epithelial tissue.'], [
      ['a', 1, 'Name the type of epithelium that forms the walls of the alveoli.', ONE('squamous (epithelium)')],
      ['b', 4, 'Explain how goblet cells and ciliated cells protect the lungs from pathogens.', EACH(4, 'goblet cells secrete mucus (1)', 'mucus traps pathogens / dust / particles (1)', 'cilia beat / move in a coordinated wave (1)', 'mucus is moved up (the trachea) to the throat to be swallowed / removed (1)')],
      ['c', 3, 'Chronic obstructive pulmonary disease (COPD) damages the walls of the alveoli.\nExplain why a person with COPD may have a lower concentration of oxygen in their blood.', EACH(3, 'alveolar walls break down so there is a smaller surface area (1)', 'loss of elasticity / air trapped so less ventilation / smaller concentration gradient (1)', 'thickened walls / mucus increase the diffusion distance (1)', 'so less oxygen diffuses into the blood (1)')]
    ]),
    Q(6, ['Two people drank the same glucose solution after fasting. Their blood glucose concentration was measured for 3 hours.', 'Figure 4 shows the results (illustrative data).'], [
      ['a', 1, 'Name the hormone released when blood glucose concentration rises.', ONE('insulin'), { fig: p1f6 }],
      ['b', 3, 'Describe how blood glucose concentration is returned to normal in Person A between 30 and 120 minutes.\nUse data from Figure 4 in your answer.', EACH(3, 'blood glucose falls from 140 to 92 mg per 100 cm³ (1)', 'β cells (in the pancreas) detect the rise and release insulin (1)', 'insulin causes cells / liver / muscle to take up glucose (1)', 'glucose converted to glycogen (in liver / muscle) (1)', 'negative feedback – less insulin released as glucose falls (1)')],
      ['c', 6, 'A doctor thinks that Person B has type 1 diabetes.\nDiscuss whether the data in Figure 4 supports the doctor’s view.', IND('Person B starts higher (150 vs 90) – fasting level above normal', 'Person B rises higher (to 250 vs 140) and peaks later (90 min vs 30 min)', 'Person B is still high at 180 min (225) – not returned to the fasting level; Person A returns to 90 by 150 min', 'type 1 diabetes – β cells do not produce insulin, so cells do not take up glucose and glycogen is not formed', 'negative feedback cannot reduce glucose – consistent with no / very little insulin', 'but the same pattern could be type 2 diabetes (insulin made but cells do not respond) – the graph alone cannot tell them apart', 'only two people / one test – further tests, e.g. blood insulin levels, needed', 'conclusion: data supports diabetes but does not prove it is type 1')]
    ])
  ]));

  /* ═════════ Paper 2 ═════════ */
  const p2f1 = fg('as1-p2-f1', 'Figure 1', 'Haworth ring diagram of a hexose sugar: a six-membered ring containing an oxygen atom at the top right. Carbon 1 on the right has OH below the ring and H above. Carbon 5 at the top left carries CH2OH above the ring.', () => D.glucose({ numbers: true }).replace(/α-glucose: OH on carbon 1 below the ring/, ''));
  const p2f2 = fg('as1-p2-f2', 'Figure 2', 'A plant cell with four structures labelled: A = the thick outer layer (cell wall); B = the large central sac of cell sap (vacuole); C = green oval organelles with internal membranes (chloroplasts); D = channels through the wall between cells (plasmodesmata).', () => D.plantCell({ labels: 'letters', only: ['wall', 'vacuole', 'chloroplast', 'plasmodesmata'] }));
  const p2f3 = fg('as1-p2-f3', 'Figure 3', 'A synapse with three labels: A = small round sacs in the presynaptic knob (synaptic vesicles); B = the gap between the two neurones (synaptic cleft); C = proteins on the postsynaptic membrane (receptors).', () => D.synapse({ labels: 'letters', only: ['vesicle', 'cleft', 'receptor'] }));
  const p2f4 = fg('as1-p2-f4', 'Figure 4', 'Fluid mosaic model of a membrane with labels: A = the round head of a phospholipid; B = a protein forming a pore through the membrane (channel protein); C = a large protein spanning the membrane with a binding site (carrier protein).', () => D.membrane({ channel: true, carrier: true, glyco: true, labels: 'letters', only: ['head', 'channel', 'carrier'] }));
  papers.push(paper(2, 'Carbohydrates · plant cells · synapses · membranes and SA:V · muscle fibres · atherosclerosis', 'Glucose, organelles, synaptic transmission and drugs, transport, fibre types and a 6-mark discussion on heart-disease risk factors.', [
    Q(1, ['Carbohydrates are used for energy release and storage.', 'Figure 1 shows the structure of a monosaccharide.'], [
      ['a', 1, MC('Which of the following is the molecule shown in Figure 1?', ['α-glucose', 'β-glucose', 'fructose', 'ribose']), MCS('A (α-glucose)', 'The OH on carbon 1 is below the ring; β-glucose has it above; fructose has a five-membered ring; ribose is a pentose.'), { fig: p2f1 }],
      ['b', 1, 'Name the polysaccharide made from β-glucose.', ONE('cellulose')],
      ['c', 2, 'Explain one way the structure of glycogen makes it suitable as an energy store in animals.', L('Award one mark for a feature and one linked mark for the explanation, e.g.:', '• highly branched (1) so many ends for enzymes to hydrolyse quickly / rapid release of glucose (1)', '• insoluble (1) so does not affect water potential / osmosis (1)', '• compact (1) so a lot can be stored in a small space (1)')],
      ['d', 2, 'Describe how to test a solution for the presence of a reducing sugar.', EACH(2, 'add Benedict’s solution (1)', 'heat in a water bath / to about 80 °C (1)', 'positive result: blue → brick-red / orange / green precipitate (1)')]
    ]),
    Q(2, ['Figure 2 shows a plant cell.'], [
      ['a', 1, 'Identify the structure labelled C.', ONE('chloroplast'), { fig: p2f2 }],
      ['b', 1, 'State the function of the structures labelled D.', ONE('allow substances to move between (the cytoplasm of) neighbouring cells / cell communication')],
      ['c', 2, 'Give two organelles found in both plant cells and animal cells.', EACH(2, 'nucleus (1)', 'mitochondria (1)', 'ribosomes (1)', 'endoplasmic reticulum (1)', 'Golgi apparatus (1)', 'plasma membrane (1)')],
      ['d', 2, 'Explain why the cell in Figure 2 does not burst when placed in pure water.', EACH(2, 'water enters by osmosis (1)', 'the (cellulose) cell wall / structure A is strong / resists expansion (1)', 'the cell becomes turgid instead of bursting (1)')],
      ['e', 2, 'A chloroplast is 4 µm long. In a micrograph it is 20 mm long.\nCalculate the magnification.', L('Award one mark for each of the following:', '• 20 mm = 20 000 µm (1)', '• 20 000 ÷ 4 = × 5000 (1)')]
    ]),
    Q(3, ['Figure 3 shows a synapse between two neurones.'], [
      ['a', 1, 'Name the structure labelled A.', ONE('(synaptic) vesicle'), { fig: p2f3 }],
      ['b', 4, 'Describe how a nerve impulse is passed across the synapse.', EACH(4, 'impulse / action potential arrives at the presynaptic knob (1)', 'calcium ions diffuse in / Ca²⁺ channels open (1)', 'vesicles fuse with the membrane and release neurotransmitter (by exocytosis) (1)', 'neurotransmitter diffuses across the cleft / B (1)', 'binds to receptors / C on the postsynaptic membrane (1)', 'sodium ions enter, depolarising the postsynaptic membrane / new action potential (1)')],
      ['c', 2, 'Parkinson’s disease is treated with a drug called L-dopa.\nExplain how L-dopa helps people with Parkinson’s disease.', EACH(2, 'Parkinson’s disease involves too little dopamine / loss of dopamine-producing neurones (1)', 'L-dopa is a precursor converted into dopamine (in the brain) (1)', 'so more dopamine binds to receptors / synaptic transmission increases (1)')],
      ['d', 1, MC('Which of the following describes a drug that binds to receptor C but does not activate it?', ['agonist', 'antagonist', 'enzyme', 'precursor']), MCS('B (antagonist)', 'An agonist activates the receptor; a precursor is converted into the transmitter; an enzyme breaks transmitters down.')]
    ]),
    Q(4, ['Figure 4 shows part of a cell surface membrane.'], [
      ['a', 1, 'Name the molecule that the part labelled A belongs to.', ONE('phospholipid'), { fig: p2f4 }],
      ['b', 2, 'Explain why this structure is described as a fluid mosaic.', EACH(2, 'fluid: phospholipids / proteins can move (sideways) within the membrane (1)', 'mosaic: proteins are scattered / embedded among the phospholipids (1)')],
      ['c', 3, 'Compare facilitated diffusion with active transport.', EACH(3, 'both use (membrane) proteins / B or C (1)', 'facilitated diffusion is down a concentration gradient; active transport is against it (1)', 'facilitated diffusion is passive / needs no ATP; active transport needs ATP (1)', 'active transport only uses carrier proteins; facilitated diffusion can use channels (1)')],
      ['d', 2, 'A cell is modelled as a cube with sides of 3 µm.\nCalculate its surface area to volume ratio.', L('Award one mark for each of the following:', '• surface area = 6 × 3 × 3 = 54 µm² and volume = 3 × 3 × 3 = 27 µm³ (1)', '• ratio = 2 : 1 (1)')],
      ['e', 2, 'Explain why large multicellular organisms need specialised gas exchange surfaces.', EACH(2, 'smaller surface area to volume ratio (1)', 'diffusion distance to inner cells too great / diffusion across the body surface too slow (1)', 'higher demand for oxygen / metabolic rate (1)')]
    ]),
    Q(5, ['Skeletal muscle contains slow-twitch and fast-twitch fibres.', 'The table shows the percentage of each fibre type in the leg muscle of two athletes (illustrative data).', 'Athlete · slow-twitch / % · fast-twitch / %', 'Sprinter · 25 · 75', 'Marathon runner · 80 · 20'], [
      ['a', 3, 'Describe the structure of a skeletal muscle fibre.', EACH(3, 'long cell with many nuclei / multinucleate (1)', 'surrounded by a sarcolemma (1)', 'contains many myofibrils (1)', 'myofibrils made of actin and myosin filaments arranged in sarcomeres (1)', 'striated / striped appearance; many mitochondria (1)')],
      ['b', 3, 'Explain why the marathon runner has a higher percentage of slow-twitch fibres than the sprinter.', EACH(3, 'slow-twitch fibres have many mitochondria / much myoglobin / many capillaries (1)', 'for aerobic respiration / constant ATP supply (1)', 'resist fatigue so suited to endurance / long-distance running (1)', 'sprinter needs fast, powerful contraction for a short time – fast-twitch (1)')],
      ['c', 2, 'Calculate the ratio of slow-twitch to fast-twitch fibres for the marathon runner.\nGive your answer in its simplest form.', L('Award one mark for each of the following:', '• 80 : 20 (1)', '• = 4 : 1 (1)')]
    ]),
    Q(6, ['Atherosclerosis begins when the endothelium lining an artery is damaged.', 'The table shows the number of new cases of heart disease per 1000 people per year in four groups (illustrative data).', 'Group · new cases per 1000 people per year', 'non-smoker, normal blood pressure · 4', 'non-smoker, high blood pressure · 9', 'smoker, normal blood pressure · 10', 'smoker, high blood pressure · 22'], [
      ['a', 4, 'Explain how atherosclerosis develops.', EACH(4, 'endothelium damaged (e.g. by high blood pressure / chemicals in smoke) (1)', 'inflammatory response / white blood cells enter the artery wall (1)', 'cholesterol / LDL / fatty material builds up to form an atheroma / plaque (1)', 'lumen narrows / artery wall hardens / loses elasticity (1)', 'blood flow reduced / blood pressure increases further / risk of a clot (1)')],
      ['b', 6, 'Discuss what the data shows about smoking and high blood pressure as risk factors for heart disease.', IND('both factors increase risk compared with neither: 9 and 10 vs 4 per 1000', 'smoking alone raises cases by 6 per 1000 (2.5×); high blood pressure alone by 5 per 1000 (2.25×) – similar size of effect', 'both together give 22 per 1000 – 5.5× – more than adding the two separate increases (4 + 6 + 5 = 15), so the effects combine / multiply', 'biology: high BP damages endothelium mechanically; chemicals in smoke damage endothelium and raise BP; damage starts atheroma formation', 'limitations: data illustrative; sample size and other factors (age, diet, cholesterol, exercise, genetics) not given; correlation not proof of cause', 'conclusion: both are risk factors; the greatest risk is when both are present')]
    ])
  ]));

  /* ═════════ Paper 3 ═════════ */
  const p3f1 = fg('as1-p3-f1', 'Figure 1', 'General structure of an amino acid: a central carbon bonded to H2N on the left, a group labelled X (COOH) on the right, R above and H below.', () => D.mol({ w: 380, h: 200, fs: 17, atoms: [[80, 100, 'H_2N'], [190, 100, 'C'], [300, 100, 'X'], [190, 35, 'R'], [190, 165, 'H']], bonds: [[0, 1], [1, 2], [1, 3], [1, 4]], label: 'Amino acid' }));
  const p3f3 = fg('as1-p3-f3', 'Figure 2', 'Drawing of an electron micrograph of an animal cell. X labels a large round structure with a dark spot inside (nucleus). Y labels an oval organelle with internal folds (mitochondrion). Stacked parallel lines near the edge are rough endoplasmic reticulum.', () => D.micrograph('animal', { labels: [[250, 170, 330, 60, 'X'], [385, 110, 450, 40, 'Y']] }));
  const p3f6 = fg('as1-p3-f6', 'Figure 3', 'Graph of rate of reaction (arbitrary units) against temperature (°C, 10 to 60). Points: 10 °C = 8, 20 °C = 18, 30 °C = 34, 40 °C = 52, 50 °C = 30, 60 °C = 4.', () => D.graph({ w: 600, h: 330, x: [0, 70, 10], y: [0, 60, 10], xl: 'temperature / °C', yl: 'rate of reaction / arbitrary units', grid: 'fine', series: [{ dots: 'x', pts: [[10, 8], [20, 18], [30, 34], [40, 52], [50, 30], [60, 4]] }] }));
  papers.push(paper(3, 'Proteins · specialised cells · micrographs · lipids · osmoregulation · enzymes and temperature', 'Amino acids and protein tests, adapted cells, organelles, triglycerides and membranes, ADH, and a 6-mark discussion on using an enzyme at high temperature.', [
    Q(1, ['Figure 1 shows the general structure of an amino acid.'], [
      ['a', 1, 'Name the group labelled X.', ONE('carboxyl (group) / COOH (accept carboxylic acid group)'), { fig: p3f1 }],
      ['b', 2, 'Name the bond formed when two amino acids join and the type of reaction that forms it.', L('Award one mark for each of the following:', '• peptide bond (1)', '• condensation (reaction) (1)')],
      ['c', 1, MC('Which of the following bonds is not involved in holding the tertiary structure of a protein?', ['disulfide bridge', 'glycosidic bond', 'hydrogen bond', 'ionic bond']), MCS('B (glycosidic bond)', 'Glycosidic bonds join monosaccharides; the other three hold tertiary structure.')],
      ['d', 2, 'Describe how to test a food sample for protein.', EACH(2, 'add Biuret solution / reagent (accept sodium hydroxide then copper sulfate) (1)', 'positive result: blue → purple / lilac / violet (1)')]
    ]),
    Q(2, ['Multicellular organisms contain specialised cells.'], [
      ['a', 4, 'Explain two ways an erythrocyte is adapted to carry oxygen.', L('Award one mark for each adaptation and one linked mark for each explanation, up to 4 marks:', '• no nucleus (1) so more space for haemoglobin / more oxygen carried (1)', '• biconcave shape (1) gives a large surface area for diffusion of oxygen (1)', '• flexible / small (1) can pass through capillaries / short diffusion distance (1)', '• contains haemoglobin (1) which binds oxygen (1)')],
      ['b', 2, 'Explain how root hair cells absorb mineral ions from the soil.', EACH(2, 'by active transport (1)', 'against the concentration gradient using ATP from many mitochondria (1)', 'long hair gives a large surface area (1)')],
      ['c', 1, 'State the function of thrombocytes.', ONE('blood clotting (accept forming a clot / stop bleeding)')],
      ['d', 1, MC('Which of the following cells has walls strengthened with lignin?', ['companion cell', 'palisade cell', 'root hair cell', 'xylem vessel']), MCS('D (xylem vessel)', 'Lignin strengthens and waterproofs xylem.')]
    ]),
    Q(3, ['Figure 2 is a drawing of an electron micrograph of an animal cell.'], [
      ['a', 2, 'Identify the structures labelled X and Y.', L('Award one mark for each of the following:', '• X: nucleus (1)', '• Y: mitochondrion (1)'), { fig: p3f3 }],
      ['b', 2, 'In the micrograph, organelle Y is 15 mm long. The magnification is × 5000.\nCalculate the actual length of Y in micrometres (µm).', L('Award one mark for each of the following:', '• 15 mm = 15 000 µm / 15 ÷ 5000 = 0.003 mm (1)', '• 15 000 ÷ 5000 = 3 µm (1)')],
      ['c', 2, 'Explain why organelles such as ribosomes can be seen in an electron micrograph but not with a light microscope.', EACH(2, 'electron microscope has a much higher resolution (1)', 'because electrons have a much shorter wavelength than light (1)', 'ribosomes are smaller than the resolution limit of a light microscope (about 0.2 µm) (1)')],
      ['d', 2, 'Explain why muscle cells contain many of the organelles labelled Y.', EACH(2, 'mitochondria are the site of aerobic respiration (1)', 'releasing energy to make ATP (1)', 'ATP needed for muscle contraction (1)')]
    ]),
    Q(4, ['Lipids include triglycerides and phospholipids.'], [
      ['a', 3, 'Describe how a triglyceride is formed.', EACH(3, 'one glycerol and three fatty acids (1)', 'condensation reactions / three water molecules released (1)', 'ester bonds formed / esterification (1)')],
      ['b', 2, 'Describe the difference between a saturated and an unsaturated fatty acid.', EACH(2, 'saturated: no C=C double bonds / only single bonds (1)', 'unsaturated: one or more C=C double bonds (1)', 'unsaturated chains have kinks so do not pack closely / are liquid at room temperature (1)')],
      ['c', 2, 'Describe the emulsion test for lipids.', EACH(2, 'shake / mix the sample with ethanol, then add (pour into) water (1)', 'cloudy white emulsion shows lipid present (1)')],
      ['d', 3, 'Explain why phospholipids form a bilayer in cell membranes.', EACH(3, 'phospholipids have a hydrophilic (phosphate) head and hydrophobic (fatty acid) tails (1)', 'heads face the watery cytoplasm and tissue fluid (1)', 'tails point inwards, away from water (1)', 'forms a barrier to water-soluble substances (1)')]
    ]),
    Q(5, ['The concentration of the blood is controlled by antidiuretic hormone (ADH).'], [
      ['a', 1, 'Name the gland that releases ADH into the blood.', ONE('pituitary gland (accept posterior pituitary)')],
      ['b', 3, 'Describe how the body responds when a person becomes dehydrated.', EACH(3, 'osmoreceptors in the hypothalamus detect the fall in water potential (1)', 'more ADH released (1)', 'collecting ducts / kidney tubules become more permeable to water (1)', 'more water reabsorbed into the blood / small volume of concentrated urine (1)')],
      ['c', 2, 'A student drank 1 dm³ of water. Her urine production rose to 8 cm³ per minute after 60 minutes. On another day she drank 1 dm³ of a salt solution with the same concentration as her blood. Her urine production stayed at about 1 cm³ per minute (illustrative data).\nExplain the difference in urine production.', EACH(2, 'water lowers the solute concentration / raises the water potential of the blood (1)', 'less ADH released, so less water reabsorbed / more dilute urine (1)', 'salt solution does not change the blood water potential so ADH release does not change (1)')],
      ['d', 2, 'Explain the difference between negative feedback and positive feedback.', L('Award one mark for each of the following:', '• negative feedback reverses a change / returns the factor to the set point (1)', '• positive feedback amplifies / increases the change (e.g. labour contractions, blood clotting) (1)')]
    ]),
    Q(6, ['A company tested an enzyme to see if it could be used in a washing powder.', 'Figure 3 shows the rate of reaction of the enzyme at different temperatures (illustrative data).'], [
      ['a', 2, 'Explain why the rate of reaction increases between 10 °C and 40 °C.', EACH(2, 'molecules have more kinetic energy (1)', 'more (successful) collisions between enzyme and substrate (1)', 'more enzyme–substrate complexes form per second (1)'), { fig: p3f6 }],
      ['b', 2, 'Calculate the rate of reaction at 30 °C as a percentage of the maximum rate shown in Figure 3.\nGive your answer to 3 significant figures.', L('Award one mark for each of the following:', '• 34 ÷ 52 × 100 (1)', '• = 65.4% (1)')],
      ['c', 6, 'The company wants to use the enzyme in a washing powder for a 60 °C wash.\nDiscuss whether this enzyme is suitable.', IND('optimum about 40 °C; rate falls sharply above the optimum – only 4 at 60 °C (about 8% of the maximum)', 'at 60 °C hydrogen / ionic bonds in the tertiary structure break – active site changes shape – denatured – stains not digested', 'denaturation is permanent, so the enzyme will not recover as the water cools', 'at 30–40 °C the enzyme works well – suitable for a low-temperature wash, which also saves energy', 'only one sample tested / readings 10 °C apart – the exact optimum and the temperature at which denaturation starts are uncertain', 'other factors: pH of detergent, time of the wash cycle, enzyme stability in storage', 'conclusion: not suitable for 60 °C; suitable for a 30–40 °C wash, or use an enzyme from a heat-tolerant organism')]
    ])
  ]));

  /* ═════════ Paper 4 ═════════ */
  const p4f1 = fg('as1-p4-f1', 'Figure 1', 'Displayed formula of a water molecule: an O atom joined by single lines to two H atoms in a bent shape, with two lone pairs on the oxygen.', () => D.mol({ w: 340, h: 180, fs: 18, atoms: [[170, 70, 'O'], [100, 130, 'H'], [240, 130, 'H']], bonds: [[0, 1], [0, 2]], lone: [[0, -55], [0, -125]], label: 'Water' }));
  const p4f4 = fg('as1-p4-f4', 'Figure 2', 'Part of a DNA molecule with four base pairs. Strand 1 bases from top: A, T, G, C. Strand 2 bases from top: T, A, Z, G. The base labelled Z pairs with G.', () => D.dna('ATGC', { blank: [2], blankLabel: 'Z', note: '- - - bonds between bases' }));
  papers.push(paper(4, 'Water · secretion · nerve impulses and drugs · DNA and transcription · osmosis · blood pressure', 'Water properties, organelles in secretion, conduction speed, base pairing, a potato-osmosis practical and a 6-mark discussion on ageing and blood pressure.', [
    Q(1, ['Water makes up about 70% of the mass of the human body.', 'Figure 1 shows a water molecule.'], [
      ['a', 1, MC('Which of the following types of bond joins the hydrogen atoms to the oxygen atom in Figure 1?', ['covalent', 'hydrogen', 'ionic', 'peptide']), MCS('A (covalent)', 'Hydrogen bonds form between water molecules, not within them.'), { fig: p4f1 }],
      ['b', 2, 'Explain why water molecules are attracted to each other.', EACH(2, 'water is polar / oxygen is δ− and hydrogen is δ+ (1)', 'hydrogen bonds form between the δ+ H of one molecule and the δ− O of another (1)')],
      ['c', 2, 'Explain how water helps to regulate body temperature.', EACH(2, 'high specific heat capacity – a lot of energy is needed to change its temperature (1)', 'so body temperature changes slowly / stays stable (1)', 'evaporation of sweat removes a lot of heat / high latent heat of vaporisation (1)')],
      ['d', 1, 'State one way water is used for transport in the body.', ONE('solvent in blood plasma for glucose / ions / urea / hormones (accept carries dissolved substances in blood)')]
    ]),
    Q(2, ['Cells in the pancreas make and secrete digestive enzymes.'], [
      ['a', 4, 'Describe the route of an enzyme from where it is made to where it leaves the cell.', EACH(4, 'made on ribosomes on the rough endoplasmic reticulum (1)', 'transported through the RER and in vesicles to the Golgi apparatus (1)', 'modified / packaged by the Golgi apparatus (1)', 'into secretory vesicles that move to the plasma membrane (1)', 'released by exocytosis (1)')],
      ['b', 1, 'State the function of the nucleolus.', ONE('makes ribosomes / rRNA')],
      ['c', 2, 'Explain why pancreatic cells contain many mitochondria.', EACH(2, 'to release energy / make ATP by aerobic respiration (1)', 'ATP needed for protein synthesis / vesicle movement / exocytosis (1)')],
      ['d', 1, MC('Which of the following organelles contains hydrolytic enzymes that break down worn-out organelles?', ['centriole', 'Golgi apparatus', 'lysosome', 'ribosome']), MCS('C (lysosome)')]
    ]),
    Q(3, ['Neurones conduct impulses at different speeds (illustrative data): a myelinated neurone 90 m s⁻¹; a non-myelinated neurone 1.5 m s⁻¹.'], [
      ['a', 2, 'Describe how the resting potential of a neurone is maintained.', EACH(2, 'sodium–potassium pump uses ATP (1)', 'pumps 3 Na⁺ out for every 2 K⁺ in (1)', 'membrane is more permeable to K⁺, so K⁺ diffuses out / inside about −70 mV (1)')],
      ['b', 2, 'Explain how an agonist drug affects synaptic transmission.', EACH(2, 'has a similar shape to the neurotransmitter / complementary to the receptor (1)', 'binds to and activates the receptor (1)', 'increases transmission / more postsynaptic action potentials (1)')],
      ['c', 2, 'Calculate the time taken for an impulse to travel 0.9 m along the myelinated neurone.\nGive your answer in milliseconds (ms).', L('Award one mark for each of the following:', '• time = 0.9 ÷ 90 = 0.01 s (1)', '• = 10 ms (1)')],
      ['d', 2, 'Explain why the myelinated neurone conducts impulses faster.', EACH(2, 'myelin insulates the axon (1)', 'depolarisation only at the nodes of Ranvier / saltatory conduction (1)', 'impulse jumps from node to node (1)')]
    ]),
    Q(4, ['Figure 2 shows part of a DNA molecule.'], [
      ['a', 1, 'Identify the base labelled Z.', ONE('cytosine (accept C)'), { fig: p4f4 }],
      ['b', 1, 'Name the type of bond shown by the dashed lines between the bases.', ONE('hydrogen bonds')],
      ['c', 4, 'Describe how a molecule of mRNA is made by transcription.', EACH(4, 'DNA unwinds / hydrogen bonds between bases break (1)', 'one strand acts as a template (1)', 'RNA polymerase binds (1)', 'free RNA nucleotides pair with complementary bases (1)', 'uracil pairs with adenine (1)', 'nucleotides joined by RNA polymerase / phosphodiester bonds form (1)', 'mRNA leaves the nucleus through a nuclear pore (1)')],
      ['d', 2, 'Give two differences between DNA and mRNA.', EACH(2, 'DNA is double-stranded, mRNA single-stranded (1)', 'deoxyribose in DNA, ribose in mRNA (1)', 'thymine in DNA, uracil in mRNA (1)', 'DNA is longer / mRNA is a copy of one gene (1)')],
      ['e', 2, 'A section of mRNA has the base sequence AUGGCU.\nGive the base sequence of the DNA template strand it was transcribed from.', L('Award two marks for TACCGA', 'Award one mark for one or two errors, or for the coding-strand sequence ATGGCT.')]
    ]),
    Q(5, ['A student placed cylinders of potato in sucrose solutions of different concentrations for 24 hours.', 'The table shows the results (illustrative data).', 'Sucrose / mol dm⁻³ · 0.0 · 0.2 · 0.4 · 0.6', 'Change in mass / % · +18 · +6 · −4 · −12'], [
      ['a', 2, 'Define the term osmosis.', EACH(2, 'net movement of water molecules (1)', 'from a dilute solution to a more concentrated solution / from higher to lower water potential (1)', 'across a partially permeable membrane (1)')],
      ['b', 2, 'Explain the result for the 0.6 mol dm⁻³ solution.', EACH(2, 'the solution is more concentrated than the potato cells / lower water potential (1)', 'water leaves the cells by osmosis, so mass decreases (1)')],
      ['c', 2, 'A cylinder in 0.6 mol dm⁻³ solution had a starting mass of 2.50 g. Its final mass was 2.20 g.\nShow that the percentage change in mass is −12%.', L('Award one mark for each of the following:', '• change = 2.20 − 2.50 = −0.30 g (1)', '• −0.30 ÷ 2.50 × 100 = −12% (1)')],
      ['d', 2, 'Use the data to estimate the sucrose concentration that would cause no change in mass.\nShow your working.', L('Award one mark for each of the following:', '• the value lies between 0.2 and 0.4 mol dm⁻³ where the change goes from +6% to −4% (1)', '• about 0.32 mol dm⁻³ (accept 0.30–0.34) (1)')]
    ]),
    Q(6, ['Blood pressure is controlled by negative feedback.', 'The table shows the percentage of adults with high blood pressure in different age groups (illustrative data).', 'Age / years · 18–34 · 35–54 · 55–74 · 75+', 'Adults with high blood pressure / % · 5 · 20 · 45 · 60'], [
      ['a', 1, 'Name the receptors that detect changes in blood pressure.', ONE('baroreceptors (accept pressure receptors / stretch receptors)')],
      ['b', 3, 'Describe how the body returns blood pressure to normal when it rises.', EACH(3, 'baroreceptors (in the aorta / carotid arteries) detect the rise (1)', 'impulses to the medulla / cardiovascular centre (1)', 'more impulses along parasympathetic nerves / fewer along sympathetic (1)', 'heart rate / force of contraction decreases (1)', 'arterioles dilate / vasodilation (1)')],
      ['c', 6, 'Discuss how ageing and lifestyle can affect the control of blood pressure.\nUse the data in your answer.', IND('percentage with high BP rises with age: 5% at 18–34 to 60% at 75+ (12×)', 'ageing: arteries lose elasticity; baroreceptors less sensitive; feedback loop weakens so BP is not corrected', 'atherosclerosis builds up over time – narrower lumen, higher pressure', 'lifestyle: high salt / poor nutrition, obesity, inactivity, smoking, alcohol raise BP and damage endothelium', 'regular physical activity and a healthy diet can reduce BP – not all of the age effect is unavoidable', 'data shows correlation only; no lifestyle information given; illustrative data', 'conclusion: ageing weakens control, but lifestyle factors add to the risk and can be changed')]
    ])
  ]));

  /* ═════════ Paper 5 ═════════ */
  const p5f2 = fg('as1-p5-f2', 'Figure 1', 'A relaxed sarcomere between two Z lines with an M line in the centre. P labels a thin filament attached to a Z line (actin). Q labels a thick filament in the centre with heads (myosin).', () => D.sarcomere({ letters: ['P', 'Q'] }));
  const p5f4 = fg('as1-p5-f4', 'Figure 2', 'An animal cell with three labels: A = an oval organelle with a folded inner membrane (mitochondrion); B = flattened membrane sacs covered in dots (rough endoplasmic reticulum); C = a stack of curved flattened sacs with small vesicles (Golgi apparatus).', () => D.animalCell({ labels: 'letters', only: ['mito', 'rer', 'golgi'] }));
  const p5f5 = fg('as1-p5-f5', 'Figure 3', 'Graph of initial rate of reaction (%) against substrate concentration (arbitrary units, 0 to 10). The rate rises steeply from 0 to about 67% at 3 units, then increases more slowly, reaching about 94% at 8 units and 96% at 10 units (levelling off).', () => D.graph({ w: 600, h: 320, x: [0, 10, 2], y: [0, 100, 20], xl: 'substrate concentration / arbitrary units', yl: 'initial rate of reaction / %', grid: 'fine', series: [{ pts: [[0, 0], [1, 30], [2, 52], [3, 67], [4, 77], [5, 84], [6, 89], [8, 94], [10, 96]], smooth: true }] }));
  papers.push(paper(5, 'Plant transport cells · sarcomeres · food tests · cell structure and antibiotics · substrate concentration · fight or flight', 'Xylem and phloem, muscle contraction, carbohydrate tests, organelles, enzyme kinetics and a 6-mark discussion on nervous and hormonal control in exercise.', [
    Q(1, ['Plants contain specialised cells for photosynthesis and transport.'], [
      ['a', 1, MC('Which of the following cells contains the most chloroplasts?', ['companion cell', 'palisade mesophyll cell', 'root hair cell', 'xylem vessel']), MCS('B (palisade mesophyll cell)')],
      ['b', 3, 'Explain how the structure of xylem vessels is related to their function.', EACH(3, 'no end walls / hollow / dead cells form a continuous tube (1)', 'so water flows easily up the plant (1)', 'walls strengthened with lignin – withstand tension / do not collapse (1)', 'pits allow water to move sideways between vessels (1)')],
      ['c', 2, 'Explain the role of companion cells in phloem.', EACH(2, 'companion cells have many mitochondria (1)', 'provide ATP to load sucrose into sieve tubes (1)', 'carry out metabolic functions for sieve tube elements, which have few organelles (1)')]
    ]),
    Q(2, ['Figure 1 shows a sarcomere from a skeletal muscle fibre.'], [
      ['a', 1, 'Name the protein that makes up filament Q.', ONE('myosin'), { fig: p5f2 }],
      ['b', 2, 'Describe what happens to the sarcomere when the muscle contracts.', EACH(2, 'actin / P slides over / between myosin / Q (1)', 'Z lines move closer together / sarcomere shortens (1)', 'filaments do not change length (1)')],
      ['c', 2, 'A sarcomere is 2.5 µm long when relaxed and 2.0 µm long when contracted.\nCalculate the percentage decrease in length.', L('Award one mark for each of the following:', '• (2.5 − 2.0) ÷ 2.5 × 100 (1)', '• = 20% (1)')],
      ['d', 3, 'Explain why fast-twitch muscle fibres fatigue more quickly than slow-twitch fibres.', EACH(3, 'fast-twitch have few mitochondria / little myoglobin / few capillaries (1)', 'rely on anaerobic respiration (1)', 'lactate builds up / less ATP per glucose (1)', 'slow-twitch use aerobic respiration with a steady supply of oxygen (1)')]
    ]),
    Q(3, ['A technician tested four solutions, A to D. The table shows the results.', 'Solution · iodine test · Benedict’s test · Biuret test', 'A · blue-black · blue · blue', 'B · orange-brown · brick-red · blue', 'C · orange-brown · blue · purple', 'D · blue-black · brick-red · blue'], [
      ['a', 1, 'Identify the solution that contains starch but no reducing sugar.', ONE('A')],
      ['b', 1, 'Identify the solution that contains protein.', ONE('C')],
      ['c', 2, 'Lactose and sucrose are disaccharides.\nName the monosaccharides that join to form each of them.', L('Award one mark for each of the following:', '• lactose: glucose + galactose (1)', '• sucrose: glucose + fructose (1)')],
      ['d', 4, 'Starch is made of amylose and amylopectin.\nExplain how the structures of amylose and amylopectin make starch a good energy store.', EACH(4, 'both are polymers of α-glucose – hydrolysed to glucose for respiration (1)', 'amylose is coiled / helical so it is compact (1)', 'amylopectin is branched (1,6 bonds) so has many ends for rapid hydrolysis (1)', 'starch is insoluble so does not affect water potential / osmosis (1)', 'large molecule so cannot leave the cell (1)')]
    ]),
    Q(4, ['Figure 2 shows an animal cell.'], [
      ['a', 3, 'Identify the organelles labelled A, B and C.', L('Award one mark for each of the following:', '• A: mitochondrion (1)', '• B: rough endoplasmic reticulum (1)', '• C: Golgi apparatus (1)'), { fig: p5f4 }],
      ['b', 4, 'Compare the structure of the cell in Figure 2 with the structure of a bacterial cell.', EACH(4, 'both have a plasma membrane, cytoplasm and ribosomes (1)', 'animal cell has a nucleus; bacterium has a nucleoid / DNA free in the cytoplasm (1)', 'animal cell has membrane-bound organelles (mitochondria, ER, Golgi); bacterium does not (1)', 'animal cell has 80S ribosomes; bacterium 70S (1)', 'bacterium has a cell wall / capsule / plasmids / pili; animal cell does not (1)')],
      ['c', 3, 'Doctors often find penicillin is not effective against Gram-negative bacteria.\nExplain why.', EACH(3, 'penicillin acts on the peptidoglycan cell wall / stops cross-links forming (1)', 'Gram-negative bacteria have an outer (lipid) membrane (1)', 'which prevents penicillin reaching the thin peptidoglycan layer (1)')]
    ]),
    Q(5, ['A student measured the initial rate of an enzyme-controlled reaction at different substrate concentrations.', 'Figure 3 shows the results.'], [
      ['a', 2, 'Describe the trend shown in Figure 3.', EACH(2, 'rate increases as substrate concentration increases (1)', 'steeply at first, then more slowly (1)', 'levels off at about 95% / above 8 units (1)'), { fig: p5f5 }],
      ['b', 2, 'Explain why the rate levels off at high substrate concentrations.', EACH(2, 'all the active sites are occupied / saturated (1)', 'enzyme concentration is the limiting factor (1)')],
      ['c', 2, 'Explain why the student measured initial rates.', EACH(2, 'substrate concentration falls as the reaction proceeds (1)', 'so the initial rate is the only rate at the known substrate concentration (1)', 'product build-up later could affect the rate (1)')],
      ['d', 2, 'Explain the effect of doubling the enzyme concentration at a substrate concentration of 10 units.', EACH(2, 'the rate would (approximately) double (1)', 'because there are twice as many active sites available / enzyme was limiting (1)')]
    ]),
    Q(6, ['During exercise the nervous system and the endocrine system work together.', 'The table shows measurements for one person (illustrative data).', 'Measurement · at rest · during exercise', 'heart rate / beats per minute · 70 · 150', 'breathing rate / breaths per minute · 12 · 35', 'blood adrenaline / relative units · 1.0 · 4.0'], [
      ['a', 1, 'Name the glands that release adrenaline.', ONE('adrenal glands')],
      ['b', 3, 'Explain how the autonomic nervous system increases the heart rate during exercise.', EACH(3, 'chemoreceptors detect rise in CO₂ / fall in pH (1)', 'impulses sent to the medulla / cardiovascular centre (1)', 'more impulses along sympathetic nerves to the SAN / pacemaker (1)', 'SAN fires more often so heart rate increases (1)')],
      ['c', 6, 'Discuss how the nervous and endocrine systems work together to control the body’s response to exercise.\nUse the data in your answer.', IND('heart rate more than doubles (70 → 150, ×2.1); breathing rate nearly triples (12 → 35); adrenaline rises 4×', 'nervous control: fast – chemoreceptors and baroreceptors, medulla, sympathetic nerves to heart and breathing muscles', 'endocrine control: sympathetic nerves stimulate the adrenal glands; adrenaline travels in the blood – slower but longer-lasting and widespread', 'adrenaline also increases heart rate and breathing and raises blood glucose (glycogen broken down) for respiration', 'hypothalamus links the two systems', 'the two systems reinforce each other: nerves give the rapid change, hormones maintain it', 'limitations: one person, illustrative data, no time course to show which response is faster', 'conclusion: both are needed – the nervous response starts the change and adrenaline sustains it')]
    ])
  ]));

  /* ═════════ Paper 6 ═════════ */
  const p6f4 = fg('as1-p6-f4', 'Figure 1', 'Graph of membrane potential against time with three stages labelled. P: the steep rise from −70 mV to +40 mV. Q: the steep fall from +40 mV back to about −70 mV. R: the dip below −70 mV to about −82 mV before returning to −70 mV.', () => D.graph({ w: 600, h: 330, x: [0, 5, 1], y: [-90, 50, 20], xl: 'time / ms', yl: 'membrane potential / mV', grid: 'fine', series: [{ pts: [[0, -70], [0.8, -70], [1.0, -55], [1.3, 0], [1.55, 40], [1.8, 0], [2.2, -70], [2.5, -82], [3.2, -74], [3.8, -70], [5, -70]], smooth: true, k: 0.14 }], notes: [[1.15, 0, 'P', -14, 0, 15, 'middle', true], [1.95, 0, 'Q', 16, 0, 15, 'middle', true], [2.6, -82, 'R', 0, 20, 15, 'middle', true]] }));
  papers.push(paper(6, 'Magnification · proteins · water in plants · nerve impulses · endothelium and smoking · homeostasis and diabetes', 'Cell size, protein structure, cohesion–tension, action potentials and drugs, risk data and a 6-mark discussion on managing type 2 diabetes.', [
    Q(1, ['Erythrocytes are specialised cells that carry oxygen.'], [
      ['a', 3, 'In a photomicrograph an erythrocyte has a diameter of 37.5 mm. The magnification is × 5000.\nCalculate the actual diameter of the erythrocyte in micrometres (µm).', L('Award one mark for each of the following:', '• 37.5 mm = 37 500 µm (1)', '• actual size = image size ÷ magnification / 37 500 ÷ 5000 (1)', '• = 7.5 µm (1)')],
      ['b', 1, MC('Which of the following is equal to 1 µm?', ['0.001 mm', '0.01 mm', '0.1 mm', '1000 mm']), MCS('A (0.001 mm)', '1 mm = 1000 µm.')],
      ['c', 2, 'Explain why erythrocytes have no nucleus.', EACH(2, 'more space for haemoglobin (1)', 'so more oxygen can be carried (1)', 'cell can be biconcave / more flexible (1)')]
    ]),
    Q(2, ['Haemoglobin is a globular protein. Collagen is a fibrous protein.'], [
      ['a', 2, 'Describe the quaternary structure of haemoglobin.', EACH(2, 'four polypeptide chains (two α and two β) (1)', 'each with a haem group containing iron (Fe²⁺) (1)', 'each haem binds one oxygen molecule (1)')],
      ['b', 3, 'Compare globular proteins with fibrous proteins.', EACH(3, 'globular are compact / spherical; fibrous are long strands (1)', 'globular are soluble; fibrous are insoluble (1)', 'globular have metabolic roles, e.g. enzymes / transport; fibrous are structural, e.g. collagen in skin / tendons (1)', 'globular have irregular sequences; fibrous have repetitive sequences (1)')],
      ['c', 3, 'Explain why heating an enzyme to a high temperature stops it working.', EACH(3, 'bonds holding the tertiary structure (e.g. hydrogen bonds) break (1)', 'the shape of the active site changes / enzyme is denatured (1)', 'substrate no longer fits / is not complementary (1)', 'no enzyme–substrate complexes form (1)')]
    ]),
    Q(3, ['Water moves from the roots to the leaves of a plant in the xylem.'], [
      ['a', 3, 'Explain how water is pulled up the xylem.', EACH(3, 'water evaporates from leaves / transpiration (1)', 'creates tension / negative pressure in the xylem (1)', 'water molecules are attracted to each other by hydrogen bonds / cohesion (1)', 'a continuous column of water is pulled up (cohesion–tension) (1)')],
      ['b', 2, 'Explain one way the structure of xylem vessels helps this movement.', L('Award one mark for a feature and one linked mark for the explanation, e.g.:', '• no end walls (1) so a continuous column / water flows freely (1)', '• lignin in walls (1) so vessels do not collapse under tension (1)')],
      ['c', 2, 'State two functions of water in the human body.', EACH(2, 'solvent (1)', 'medium for chemical reactions (1)', 'transport in blood (1)', 'temperature regulation / sweating (1)', 'pH regulation / electrolyte balance (1)')],
      ['d', 1, MC('Which of the following properties allows water to dissolve glucose and ions?', ['high density', 'it is a polar molecule', 'high latent heat', 'it is transparent']), MCS('B (it is a polar molecule)')]
    ]),
    Q(4, ['Figure 1 shows an action potential recorded from one point on an axon.'], [
      ['a', 1, 'Name the ion that diffuses out of the axon during stage Q.', ONE('potassium (ions) / K⁺'), { fig: p6f4 }],
      ['b', 2, 'One action potential and the recovery period after it take 4 ms.\nCalculate the maximum number of impulses the axon could carry in one second.', L('Award one mark for each of the following:', '• 4 ms = 0.004 s / 1000 ÷ 4 (1)', '• = 250 impulses per second (1)')],
      ['c', 3, 'Explain saltatory conduction.', EACH(3, 'occurs in myelinated neurones (1)', 'myelin insulates the axon so depolarisation cannot happen under it (1)', 'action potentials occur only at the nodes of Ranvier (1)', 'impulse jumps from node to node – faster (1)')],
      ['d', 2, 'Explain how a precursor drug can increase synaptic transmission.', EACH(2, 'a precursor is converted into the neurotransmitter (1)', 'more neurotransmitter made and released (1)', 'more binds to postsynaptic receptors (1)')],
      ['e', 1, 'State the role of calcium ions in the presynaptic knob.', ONE('cause vesicles to fuse with the membrane / release of neurotransmitter (exocytosis)')],
      ['f', 1, 'Name the enzyme that breaks down acetylcholine in the synaptic cleft.', ONE('acetylcholinesterase')]
    ]),
    Q(5, ['Smoking damages the endothelium that lines blood vessels.', 'In a study (illustrative data), 120 out of 2000 smokers and 40 out of 2000 non-smokers developed cardiovascular disease over 10 years.'], [
      ['a', 2, 'Describe the structure of endothelial tissue.', EACH(2, 'single layer of cells (1)', 'flat / thin / smooth cells (1)', 'lines the lumen / inside of blood vessels (1)')],
      ['b', 3, 'Explain how smoking increases the risk of atherosclerosis.', EACH(3, 'chemicals in smoke / raised blood pressure damage the endothelium (1)', 'white blood cells / cholesterol / LDL build up in the artery wall (1)', 'atheroma / plaque forms (1)', 'lumen narrows / risk of clot (1)')],
      ['c', 2, 'Use the data to calculate how many times more likely smokers were to develop cardiovascular disease than non-smokers.', L('Award one mark for each of the following:', '• 120 ÷ 2000 = 6% and 40 ÷ 2000 = 2% (accept 120 ÷ 40) (1)', '• 3 times more likely (1)')],
      ['d', 1, 'Give one other risk factor for atherosclerosis.', ONE('high blood pressure / high blood cholesterol / LDL / obesity / diabetes / lack of exercise / high-fat diet / age / genetics (any one)')]
    ]),
    Q(6, ['Type 2 diabetes occurs when cells stop responding to insulin.', 'In a study, three groups of people with type 2 diabetes had their fasting blood glucose measured at the start and after 12 weeks (illustrative data). A fasting level of about 4–6 mmol dm⁻³ is normal.', 'Group · start / mmol dm⁻³ · after 12 weeks / mmol dm⁻³', 'X: no change in lifestyle · 9.5 · 9.8', 'Y: healthier diet · 9.6 · 8.4', 'Z: healthier diet + daily exercise · 9.7 · 7.2'], [
      ['a', 1, 'Define the term homeostasis.', ONE('maintaining a constant internal environment (within narrow limits) / keeping conditions in the body close to their optimum')],
      ['b', 3, 'Explain why blood clotting is an example of positive feedback.', EACH(3, 'damage activates platelets (1)', 'activated platelets release chemicals that activate more platelets / clotting factors (1)', 'the response is amplified / each step increases the next (1)', 'until a clot (fibrin mesh) forms and the stimulus stops (1)')],
      ['c', 6, 'Discuss the effect of lifestyle changes on the management of type 2 diabetes.\nUse the data in your answer.', IND('group X rose slightly (+0.3) – no lifestyle change, condition worsening', 'group Y fell by 1.2 mmol dm⁻³; group Z fell by 2.5 mmol dm⁻³ – the largest improvement', 'no group reached the normal range of 4–6 mmol dm⁻³', 'healthier diet: less sugar / refined carbohydrate, so smaller rises in blood glucose; weight loss improves insulin sensitivity', 'exercise: muscles take up and respire more glucose; improves response to insulin; reduces body fat', 'other factors not controlled: medication, age, starting weight, how well people followed the plan', 'illustrative data / sample size not given / only 12 weeks', 'conclusion: lifestyle changes – especially diet plus exercise – improve blood glucose control, but some people may still need medication')]
    ])
  ]));

  window.BIZ_PAPERS = (window.BIZ_PAPERS || []).concat(papers);
})();
