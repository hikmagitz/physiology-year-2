// Cardiac lessons. Edit the text here; the page updates when you refresh it.
// f = slide image, c = caption. "checks" = places where a slide differs from standard textbooks.
window.LESSONS = [
{
  id: 'myocardium', system: 'heart', title: 'Myocardium: structure and electricity',
  deck: 'myocardium anatomy and function',
  goal: 'Explain how a spark in the SA node becomes a contraction, and how the autonomic nerves change it.',
  sections: [
    { h: 'Two pumps, four layers', html: `
      <p>The right heart pumps to the lungs and the left heart pumps to the body. Each side has an atrium, a weak primer pump, and a ventricle, the main pump. The left ventricle is much thicker because it works against systemic pressure.</p>
      <p>From inside to outside: <b>endocardium</b>, <b>myocardium</b>, <b>epicardium</b> (visceral pericardium), then pericardial fluid, <b>parietal pericardium</b> and <b>fibrous pericardium</b>. The fibrous layer anchors the heart, protects it and prevents overfilling.</p>`,
      figs: [{ f: 'myo/image3.png', c: 'Layers of the heart wall' }] },
    { h: 'Why the heart contracts as one', html: `
      <p>Cardiac cells are joined by <b>intercalated discs</b>, which contain two kinds of junction:</p>
      <ul><li><b>Gap junctions</b> let ions flow from cell to cell, so excitation spreads.</li><li><b>Desmosomes</b> hold the cells together during contraction.</li></ul>
      <p>This makes the muscle a <b>functional syncytium</b>. There are two: atrial and ventricular. Fibrous tissue around the AV valves insulates them from each other, so the impulse can only cross through the AV bundle.</p>`,
      figs: [{ f: 'myo/image4.jpeg', c: 'Intercalated discs, gap junctions and desmosomes' }] },
    { h: 'Five properties of the myocardium', html: `
      <table><tr><th>Property</th><th>Name</th><th>Meaning</th></tr>
      <tr><td>Excitability</td><td>Bathmotropic</td><td>Responds to a threshold stimulus</td></tr>
      <tr><td>Automaticity</td><td>Chronotropic</td><td>Sets the rate</td></tr>
      <tr><td>Conductivity</td><td>Dromotropic</td><td>Carries the impulse</td></tr>
      <tr><td>Contractility</td><td>Inotropic</td><td>Generates force</td></tr>
      <tr><td>Relaxation</td><td>Lusitropic</td><td>Allows filling</td></tr></table>` },
    { h: 'The conduction pathway', html: `
      <ol><li><b>SA node</b>, 60–80/min. In the right atrium near the superior vena cava. It is the pacemaker because it is the fastest.</li>
      <li><b>Atria</b>. Bachmann's bundle carries the impulse to the left atrium; internodal pathways carry it to the AV node.</li>
      <li><b>AV node</b>, 40–60/min. Delays the impulse by about 0.1 s so the atria empty first. It is slow because it has fewer gap junctions and thinner fibres.</li>
      <li><b>Bundle of His</b>, below 40/min. Splits into right and left branches.</li>
      <li><b>Purkinje fibres</b>. Spread the impulse through the ventricles.</li></ol>`,
      figs: [{ f: 'myo/image8.png', c: 'Electrical system of the heart' }] },
    { h: 'Nodal action potential', html: `
      <p>Nodal cells have no stable resting potential. They drift upward on their own.</p>
      <ol><li><b>Pacemaker potential:</b> from −60 mV, funny channels let Na⁺ in. Near −55 mV, T-type Ca²⁺ channels open.</li>
      <li><b>Upstroke:</b> at the −40 mV threshold, <b>L-type Ca²⁺</b> channels open and the cell reaches about +10 mV.</li>
      <li><b>Repolarization:</b> Ca²⁺ channels close and K⁺ leaves, back to −60 mV.</li></ol>
      <p class="key">The nodal upstroke is carried by calcium. The ventricular upstroke is carried by sodium.</p>`,
      figs: [{ f: 'myo/image11.png', c: 'Nodal action potential' }] },
    { h: 'Ventricular action potential', html: `
      <table><tr><th>Phase (standard numbering)</th><th>Main movement</th><th>Result</th></tr>
      <tr><td>4 Rest</td><td>K⁺ permeability dominates</td><td>−80 to −90 mV</td></tr>
      <tr><td>0 Upstroke</td><td>Na⁺ in, fast</td><td>Depolarization from −70 mV threshold</td></tr>
      <tr><td>1 Early repolarization</td><td>Na⁺ channels inactivate, K⁺ out</td><td>Small drop</td></tr>
      <tr><td>2 Plateau</td><td>Ca²⁺ in balances K⁺ out</td><td>About 250 ms</td></tr>
      <tr><td>3 Repolarization</td><td>Ca²⁺ channels close, K⁺ out</td><td>Back to rest</td></tr></table>
      <p>The long plateau keeps the cell refractory for most of the contraction. That is why cardiac muscle cannot be tetanized.</p>`,
      figs: [{ f: 'myo/image14.png', c: 'Ventricular action potential' }] },
    { h: 'From calcium to contraction', html: `
      <ol><li>The action potential runs down the T-tubule and opens L-type Ca²⁺ channels.</li>
      <li>This small Ca²⁺ entry opens <b>RyR2</b> on the sarcoplasmic reticulum, which releases much more: <b>calcium-induced calcium release</b>.</li>
      <li>Ca²⁺ binds <b>troponin C</b>. Tropomyosin moves aside and myosin binds actin.</li>
      <li>To relax, <b>SERCA</b> pumps Ca²⁺ back into the reticulum using ATP, and the Na⁺/Ca²⁺ exchanger removes the rest.</li></ol>
      <p>Troponin <b>C</b> binds calcium, <b>T</b> binds tropomyosin, and <b>I</b> inhibits by binding actin.</p>
      <p class="key">Relaxation costs ATP. This is why an ischemic heart fails to relax before it fails to contract.</p>`,
      figs: [{ f: 'myo/image19.jpeg', c: 'Excitation, contraction and relaxation' }] },
    { h: 'Autonomic control', html: `
      <table><tr><th></th><th>Sympathetic</th><th>Parasympathetic (vagus)</th></tr>
      <tr><td>Messenger</td><td>Noradrenaline, adrenaline</td><td>Acetylcholine</td></tr>
      <tr><td>Receptor</td><td>β1, Gs</td><td>M2, Gi</td></tr>
      <tr><td>Inside the cell</td><td>↑ adenylate cyclase, ↑ cAMP, ↑ PKA</td><td>↓ cAMP, and βγ opens K⁺ channels</td></tr>
      <tr><td>Nodal cells</td><td>Faster rate</td><td>Hyperpolarized, slower rate</td></tr>
      <tr><td>Ventricular muscle</td><td>Stronger and faster-relaxing beat</td><td>Very little direct effect</td></tr></table>`,
      figs: [{ f: 'myo/image24.png', c: 'β1 and M2 pathways meet at adenylate cyclase' }] }
  ],
  numbers: [['SA node', '60–80/min'], ['AV node', '40–60/min'], ['His', '< 40/min'], ['AV delay', '≈ 0.1 s'], ['Nodal threshold', '−40 mV'], ['Ventricular rest', '−80 to −90 mV'], ['Plateau', '≈ 250 ms']],
  checks: [
    ['Slides 20–21', 'The ventricular phases are numbered differently: the Na⁺ upstroke is called phase 1 and the plateau phase 3.', 'Standard numbering: 0 upstroke, 1 early repolarization, 2 plateau, 3 repolarization, 4 rest.'],
    ['Slide 30', 'Phospholamban is described as a channel that releases calcium.', 'Phospholamban is a brake on SERCA. Phosphorylation removes the brake, so more Ca²⁺ is taken up, which speeds relaxation and loads more for the next beat.'],
    ['Slide 28', 'Sympathetic fibres are said to come from C1 and C5.', 'Preganglionic cardiac sympathetic fibres arise from about T1–T5, then relay in cervical and upper thoracic ganglia.']
  ],
  cards: [
    ['Which ion carries the upstroke in the SA node?', 'Calcium, through L-type channels.'],
    ['Which ion carries the upstroke in ventricular muscle?', 'Sodium, through fast voltage-gated channels.'],
    ['Why is the SA node the pacemaker?', 'It has the fastest spontaneous rate (60–80/min), so it fires before the others can.'],
    ['What does the AV nodal delay achieve?', 'About 0.1 s for the atria to empty into the ventricles before ventricular contraction.'],
    ['What is calcium-induced calcium release?', 'Ca²⁺ entering through L-type channels opens RyR2, releasing far more Ca²⁺ from the sarcoplasmic reticulum.'],
    ['What do troponin C, T and I bind?', 'C: calcium. T: tropomyosin. I: actin (inhibitory).'],
    ['What is the role of SERCA?', 'It uses ATP to pump Ca²⁺ back into the sarcoplasmic reticulum, causing relaxation.'],
    ['Describe the β1 pathway.', 'Gs → adenylate cyclase → cAMP → PKA → more Ca²⁺ entry and faster SERCA uptake.'],
    ['Two ways M2 receptors slow the heart?', 'βγ opens K⁺ channels (hyperpolarization); αi inhibits adenylate cyclase (less cAMP).'],
    ['Why can cardiac muscle not be tetanized?', 'The plateau makes the refractory period last almost as long as the contraction.'],
    ['Inotropic, chronotropic, dromotropic, lusitropic, bathmotropic?', 'Force, rate, conduction, relaxation, excitability.']
  ],
  quiz: [
    { q: 'A drug blocks L-type calcium channels. What happens first in the SA node?', o: ['The upstroke becomes slower and the rate falls', 'The fast sodium upstroke disappears', 'Potassium channels stop opening', 'The resting potential moves to −90 mV'], e: 'The nodal upstroke depends on L-type Ca²⁺ channels, so blocking them slows firing. Verapamil works this way.' },
    { q: 'What prevents the atrial impulse from entering the ventricles directly through the muscle?', o: ['Fibrous tissue around the AV valves', 'The intercalated discs', 'The fibrous pericardium', 'Bachmann\'s bundle'], e: 'The fibrous ring insulates the two syncytia, leaving the AV bundle as the only route.' },
    { q: 'Which structure releases most of the calcium used for contraction?', o: ['Sarcoplasmic reticulum, through RyR2', 'Extracellular fluid, through L-type channels', 'Mitochondria', 'T-tubules, through the Na⁺/Ca²⁺ exchanger'], e: 'L-type entry is only the trigger. Most calcium comes from the reticulum.' },
    { q: 'The SA node fails. Which rate would you expect if the AV node takes over?', o: ['40–60/min', '60–80/min', 'Below 40/min', '100–120/min'], e: 'The next fastest pacemaker takes over. The AV node fires at 40–60/min.' },
    { q: 'Phosphorylated phospholamban causes:', o: ['Faster calcium uptake by SERCA', 'Slower calcium uptake by SERCA', 'Closure of L-type channels', 'Opening of M2-linked K⁺ channels'], e: 'Phosphorylation releases the brake on SERCA. This is how β1 stimulation speeds relaxation.' },
    { q: 'What balances calcium entry during the plateau?', o: ['Potassium leaving the cell', 'Sodium entering the cell', 'Chloride leaving the cell', 'Potassium entering the cell'], e: 'Ca²⁺ in and K⁺ out roughly cancel, keeping the potential near 0 mV.' },
    { q: 'Vagal stimulation acts mainly on:', o: ['Nodal cells', 'Ventricular muscle cells', 'Purkinje fibres', 'The epicardium'], e: 'The vagus lowers rate and AV conduction. It has little direct effect on ventricular force.' },
    { q: 'Which junction lets the action potential pass between cardiac cells?', o: ['Gap junction', 'Desmosome', 'Tight junction', 'Z line'], e: 'Gap junctions pass ions. Desmosomes are mechanical.' }
  ]
},
{
  id: 'cycle', system: 'heart', title: 'Cardiac cycle, output and heart failure',
  deck: 'Cardiac cycle + cardiac performance',
  goal: 'At any moment of the beat, say which valves are open, which way blood moves, and what the ECG shows.',
  sections: [
    { h: 'One rule for the whole cycle', html: `
      <p>Valves open and close because of <b>pressure differences</b>. Blood flows from high to low pressure, and valves stop it going back. At 72 beats/min one cycle lasts about <b>0.8 s</b>: about 0.3 s of ventricular systole and 0.5 s of diastole.</p>
      <p>Step through the phases below and check the valves each time.</p>`, widget: 'cycle' },
    { h: 'The phases in order', html: `
      <table><tr><th>Phase</th><th>AV valves</th><th>Semilunar</th><th>What happens</th></tr>
      <tr><td>Slow filling (diastasis), 0.19 s</td><td>Open</td><td>Closed</td><td>Passive filling. Flat ECG baseline.</td></tr>
      <tr><td>Atrial systole, 0.11 s</td><td>Open</td><td>Closed</td><td>Adds the last 20–30%. Follows the P wave.</td></tr>
      <tr><td>Isovolumetric contraction, 0.05 s</td><td>Closed</td><td>Closed</td><td>Pressure rises, volume fixed. <b>S1</b>.</td></tr>
      <tr><td>Rapid ejection, 0.09 s</td><td>Closed</td><td>Open</td><td>About 70% of the ejected blood leaves. LV reaches 120 mmHg, RV 25.</td></tr>
      <tr><td>Slow ejection, 0.13 s</td><td>Closed</td><td>Open</td><td>Flow continues by inertia. T wave.</td></tr>
      <tr><td>Protodiastole, 0.04 s</td><td>Closed</td><td>Closing</td><td>Ventricular pressure falls. Ends with <b>S2</b>.</td></tr>
      <tr><td>Isovolumetric relaxation, 0.08 s</td><td>Closed</td><td>Closed</td><td>Pressure falls, volume fixed.</td></tr>
      <tr><td>Rapid filling, 0.11 s</td><td>Open</td><td>Closed</td><td>Blood stored in the atria rushes in.</td></tr></table>
      <p class="key">70–80% of filling is passive. The atrial kick matters most when diastole is short or the ventricle is stiff.</p>`,
      figs: [{ f: 'cycle/image16.jpeg', c: 'Valve states through the cycle' }, { f: 'cycle/image17.png', c: 'Pressure, volume, ECG and heart sounds together' }] },
    { h: 'Heart sounds and the ECG', html: `
      <ul><li><b>S1</b>: AV valves close, at the start of systole.</li><li><b>S2</b>: semilunar valves close, at the end of systole.</li></ul>
      <p>S2 splits normally during inspiration. More blood returns to the right heart, so right ventricular ejection lasts longer and the pulmonary valve closes later.</p>
      <table><tr><th>ECG</th><th>Meaning</th></tr><tr><td>P wave</td><td>Atrial depolarization</td></tr><tr><td>PR interval</td><td>Includes the AV nodal delay</td></tr><tr><td>QRS (&lt; 0.12 s)</td><td>Ventricular depolarization</td></tr><tr><td>ST segment</td><td>Ventricles fully depolarized, so no net current</td></tr><tr><td>T wave</td><td>Ventricular repolarization</td></tr></table>`,
      figs: [{ f: 'cycle/image15.jpeg', c: 'ECG waves and intervals' }] },
    { h: 'The hexaxial system: finding the ECG axis', html: `
      <p>The six limb leads look at the heart from six directions in the frontal plane. Crossed at one point, they form a wheel with a line every 30°.</p>
      <ul><li>Current <b>toward</b> a lead's positive end: QRS points up.</li><li>Current <b>away</b>: QRS points down.</li><li>Current at <b>90°</b>: QRS is equally up and down (isoelectric).</li></ul>
      <p>Turn the axis and watch the six leads change.</p>
      <p class="note">This topic is not in your slides. It was added from standard ECG teaching.</p>`, widget: 'axis' },
    { h: 'Cardiac output', html: `
      <p class="formula">CO = HR × SV &nbsp;&nbsp;|&nbsp;&nbsp; SV = EDV − ESV</p>
      <p>At rest: 120 − 50 = 70 ml per beat, × 70 beats/min ≈ <b>5 L/min</b>.</p>
      <table><tr><th>Determinant</th><th>Meaning</th><th>Effect on stroke volume</th></tr>
      <tr><td>Preload</td><td>Stretch at the end of filling (EDV)</td><td>↑ preload, ↑ SV</td></tr>
      <tr><td>Contractility</td><td>Force at a given stretch</td><td>↑ contractility, ↑ SV</td></tr>
      <tr><td>Afterload</td><td>Resistance to ejection</td><td>↑ afterload, ↓ SV</td></tr></table>
      <p><b>Raise contractility:</b> sympathetic drive, thyroid hormones, glucagon, digoxin, dobutamine. <b>Lower it:</b> beta blockers, verapamil, low calcium, high potassium, acidosis.</p>`,
      figs: [{ f: 'cycle/image30.png', c: 'What determines cardiac output' }] },
    { h: 'How the heart regulates itself', html: `
      <table><tr><th>Effect</th><th>Trigger</th><th>Why force rises</th></tr>
      <tr><td><b>Frank–Starling</b></td><td>More filling</td><td>Better filament overlap and higher troponin C sensitivity to Ca²⁺</td></tr>
      <tr><td><b>Anrep</b></td><td>Sudden rise in afterload</td><td>Force rises with no lasting change in EDV</td></tr>
      <tr><td><b>Gregg</b></td><td>Higher coronary perfusion pressure</td><td>Distended vessels stretch nearby fibres</td></tr>
      <tr><td><b>Bowditch (treppe)</b></td><td>Faster rate</td><td>Ca²⁺ accumulates in the cell and reticulum</td></tr></table>
      <p>Frank–Starling is <b>heterometric</b> (fibre length changes). The others are <b>homeometric</b>. At very high rates Bowditch reverses: diastole is too short to recover calcium, and force falls.</p>`,
      figs: [{ f: 'cycle/image26.png', c: 'Frank–Starling as a chain of events' }, { f: 'cycle/image25.png', c: 'Cardiac length–tension curve' }] },
    { h: 'Heart failure', html: `
      <table><tr><th></th><th>Systolic</th><th>Diastolic</th></tr>
      <tr><td>Problem</td><td>Cannot eject</td><td>Cannot fill</td></tr>
      <tr><td>Typical causes</td><td>Myocardial infarction, dilated cardiomyopathy, valve regurgitation</td><td>Hypertrophy from hypertension or aortic stenosis, fibrosis, amyloidosis, tamponade</td></tr></table>
      <p><b>Right-sided failure</b> often follows lung disease such as COPD, which raises pulmonary resistance.</p>
      <p>Compensation starts when output falls:</p>
      <ol><li>Baroreceptors sense low pressure and raise sympathetic drive: faster rate, stronger beat, vasoconstriction.</li><li>Low renal flow releases <b>renin</b>, leading to <b>angiotensin II</b>: vasoconstriction, aldosterone and ADH.</li><li>Salt and water retention raise volume and preload.</li></ol>
      <p class="key">Compensation helps for a short time. Later, higher afterload causes hypertrophy and higher preload causes dilatation and oedema.</p>`,
      figs: [{ f: 'cycle/image33.png', c: 'The vicious circle of heart failure' }] }
  ],
  numbers: [['Cycle', '0.8 s'], ['Systole / diastole', '0.3 / 0.5 s'], ['EDV', '120–140 ml'], ['ESV', '50–70 ml'], ['Stroke volume', '70 ml'], ['Cardiac output', '≈ 5 L/min'], ['LV / RV peak', '120 / 25 mmHg'], ['QRS', '< 0.12 s']],
  checks: [
    ['Slide 15', 'Isovolumetric contraction is described with the AV valves open.', 'By definition all four valves are closed. If the AV valves were open, volume could change.'],
    ['Slide 30', 'Rapid filling is written as the same thing as atrial systole.', 'Rapid filling is early and passive. Atrial systole is the last event before ventricular systole.'],
    ['Slides 12–16', 'The ECG picture shows an inverted T wave.', 'A normal T wave is upright in most leads, such as I and II. T inversion in those leads can be a sign of ischemia.'],
    ['Slide 91', 'Cardiac output is said to equal blood pressure.', 'Mean arterial pressure ≈ cardiac output × total peripheral resistance.']
  ],
  cards: [
    ['Which valves are open in isovolumetric contraction?', 'None. All four are closed, so pressure rises at constant volume.'],
    ['What causes S1 and S2?', 'S1: AV valves closing. S2: semilunar valves closing.'],
    ['Why does S2 split in inspiration?', 'More venous return prolongs right ventricular ejection, so the pulmonary valve closes later.'],
    ['What share of ventricular filling is passive?', '70–80%. Atrial systole adds the last 20–30%.'],
    ['Stroke volume formula and normal value?', 'EDV − ESV = 120 − 50 = 70 ml.'],
    ['State the Frank–Starling law.', 'Within limits, the more the ventricle fills, the more forcefully it ejects.'],
    ['What is the Anrep effect?', 'Contractile force rises after a sudden increase in afterload.'],
    ['What is the Bowditch effect?', 'Force rises with heart rate because intracellular calcium accumulates.'],
    ['Systolic versus diastolic heart failure?', 'Systolic: cannot eject. Diastolic: cannot fill.'],
    ['Lead I up, aVF down: what next?', 'Check lead II. Up: still normal (0 to −30°). Down: left axis deviation.'],
    ['Which lead pairs are perpendicular?', 'I and aVF, II and aVL, III and aVR.'],
    ['What does angiotensin II do in heart failure?', 'Vasoconstriction, aldosterone release and ADH release. Afterload and preload both rise.']
  ],
  quiz: [
    { q: 'Ventricular pressure is rising quickly but ventricular volume is constant. Which phase is this?', o: ['Isovolumetric contraction', 'Rapid ejection', 'Isovolumetric relaxation', 'Atrial systole'], e: 'Constant volume means all valves are closed. Rising pressure means contraction.' },
    { q: 'EDV is 130 ml, ESV is 60 ml and heart rate is 80/min. What is the cardiac output?', o: ['5.6 L/min', '4.8 L/min', '10.4 L/min', '7.0 L/min'], e: 'SV = 130 − 60 = 70 ml. 70 × 80 = 5600 ml/min.' },
    { q: 'QRS is positive in lead I and in aVF. The axis is:', o: ['Normal', 'Left deviation', 'Right deviation', 'Extreme deviation'], e: 'Both positive places the axis between 0° and +90°.' },
    { q: 'aVL is isoelectric and lead II is strongly positive. The axis is about:', o: ['+60°', '−30°', '+90°', '0°'], e: 'The axis is perpendicular to aVL, which is the line of lead II. II is positive, so +60°.' },
    { q: 'The aortic valve opens when:', o: ['Left ventricular pressure exceeds aortic pressure', 'Left atrial pressure exceeds ventricular pressure', 'The QRS complex starts', 'Ventricular volume reaches its minimum'], e: 'Valves respond to pressure. The valve opens once the LV exceeds aortic diastolic pressure, about 80 mmHg.' },
    { q: 'Which change lowers stroke volume?', o: ['Aortic stenosis', 'More venous return', 'Dobutamine', 'Sympathetic stimulation'], e: 'Aortic stenosis raises afterload, so less blood is ejected.' },
    { q: 'Which effect is heterometric, meaning it depends on fibre length?', o: ['Frank–Starling', 'Anrep', 'Bowditch', 'Negative Bowditch'], e: 'Frank–Starling works through a change in end-diastolic fibre length.' },
    { q: 'A long history of hypertension gives a thick, stiff ventricle that fills poorly. This is:', o: ['Diastolic heart failure', 'Systolic heart failure from dilatation', 'Right-sided failure from COPD', 'Cardiac tamponade'], e: 'Hypertrophy reduces compliance, so filling is the main problem.' },
    { q: 'Which ECG feature corresponds to ventricular repolarization?', o: ['T wave', 'P wave', 'QRS complex', 'PR interval'], e: 'P is atrial depolarization, QRS is ventricular depolarization, T is ventricular repolarization.' }
  ]
},
{
  id: 'coronary', system: 'heart', title: 'Coronary perfusion and ischemia',
  deck: 'Coronary_Perfusion_and_the_Ischemic_Cascade 2026',
  goal: 'Follow ischemia from a blocked artery to an ECG change, naming each link.',
  sections: [
    { h: 'The left ventricle feeds itself in diastole', html: `
      <p>During systole the contracting wall squeezes its own vessels, so flow to the left ventricle almost stops. Most left coronary flow happens in <b>diastole</b>. The subendocardium is compressed the most, so it is the first region to suffer.</p>
      <p class="key">Tachycardia harms twice: it shortens diastole (less supply) and increases work (more demand).</p>`,
      figs: [{ f: 'cor/image2.png', c: 'Perfusion depends on diastole' }] },
    { h: 'Arteries and territories', html: `
      <ul><li><b>Left anterior descending (LAD):</b> anterior wall and septum. The artery most often blocked in infarction.</li>
      <li><b>Circumflex:</b> left atrium and the lateral and posterior left ventricle.</li>
      <li><b>Right coronary:</b> right atrium and right ventricle. It usually gives the <b>posterior interventricular artery</b>.</li></ul>
      <p>Most venous blood returns through the <b>coronary sinus</b> into the right atrium.</p>`,
      figs: [{ f: 'cor/image3.png', c: 'Coronary arteries and what they supply' }] },
    { h: 'Supply against demand', html: `
      <p class="formula">O₂ delivery = coronary blood flow × arterial O₂ content</p>
      <table><tr><th>Lowers supply</th><th>Raises demand</th></tr>
      <tr><td>Low perfusion pressure (hypotension)</td><td>Fast heart rate</td></tr>
      <tr><td>High resistance (plaque, spasm)</td><td>High afterload and wall tension</td></tr>
      <tr><td>Low O₂ content (anemia, hypoxemia)</td><td>High contractility</td></tr></table>
      <p>The heart already extracts most of the oxygen from its blood at rest. It can only meet extra demand by <b>increasing flow</b>.</p>`,
      figs: [{ f: 'cor/image6.png', c: 'Ischemia is an imbalance' }] },
    { h: 'What reduces coronary flow', html: `
      <table><tr><th>Cause</th><th>Mechanism</th></tr>
      <tr><td>Atherosclerosis (≈ 99% of obstructions)</td><td>Endothelial injury → oxidized LDL and foam cells → fibrous plaque → rupture and thrombosis</td></tr>
      <tr><td>Spasm (Prinzmetal)</td><td>Low NO and prostacyclin, high endothelin and thromboxane</td></tr>
      <tr><td>Vasculitis</td><td>Inflamed, narrowed artery wall</td></tr>
      <tr><td>Embolism</td><td>Clot from elsewhere, for example atrial fibrillation</td></tr>
      <tr><td>Myocardial causes</td><td>Hypertrophy outgrows its capillaries; dilatation or myocarditis compresses vessels</td></tr>
      <tr><td>Coronary steal</td><td>Vessels in the ischemic zone are already fully dilated. A vasodilator opens only healthy vessels and diverts flow to them.</td></tr></table>`,
      figs: [{ f: 'cor/image8.png', c: 'Stages of atherosclerosis' }, { f: 'cor/image15.png', c: 'Coronary steal' }] },
    { h: 'The metabolic shift', html: `
      <p>A healthy heart gets 60–90% of its energy from <b>fatty acid β-oxidation</b>. Without oxygen this stops and the cell switches to <b>anaerobic glycolysis</b>. The results are:</p>
      <ul><li>little ATP, so pumps fail</li><li>lactic acid, so pH falls</li><li>later, lysosomal proteases digest proteins</li></ul>`,
      figs: [{ f: 'cor/image17.png', c: 'From aerobic to anaerobic metabolism' }] },
    { h: 'Why the muscle fails', html: `
      <table><tr><th>Failure</th><th>Mechanism</th></tr>
      <tr><td><b>Relaxation</b> fails first</td><td>SERCA lacks ATP, so Ca²⁺ stays in the cytosol</td></tr>
      <tr><td><b>Contraction</b> fails next</td><td>H⁺ competes with Ca²⁺ on troponin C, and less Ca²⁺ is released</td></tr></table>`,
      figs: [{ f: 'cor/image18.png', c: 'Calcium, hydrogen ions and troponin C' }] },
    { h: 'Why the ECG changes', html: `
      <p>Without ATP the Na⁺/K⁺ pump slows, ion gradients fade and the cell becomes partly depolarized. Current then flows between healthy and ischemic tissue.</p>
      <ul><li><b>ST shift:</b> injury current between the two zones.</li><li><b>T wave flat or inverted:</b> abnormal repolarization.</li><li><b>Arrhythmia:</b> slow, uneven conduction allows re-entry.</li></ul>
      <p class="key">The cascade: ↓ flow → anaerobic metabolism → ↓ ATP and ↑ H⁺ → relaxation fails → contraction fails → ECG changes → pain.</p>`,
      figs: [{ f: 'cor/image19.png', c: 'The ischemic cascade' }, { f: 'cor/image21.png', c: 'How ischemia appears on the ECG' }] }
  ],
  numbers: [['Resting coronary flow', '≈ 80 ml/min/100 g'], ['Resting O₂ delivery', '≈ 16 ml/min/100 g'], ['Energy from fatty acids', '60–90%'], ['Atherosclerotic obstruction', '≈ 99%']],
  checks: [
    ['Slide 3', 'The open aortic valve leaflets are said to block the coronary openings in systole.', 'The main reason flow falls in systole is compression of vessels inside the contracting wall, not the leaflets.']
  ],
  cards: [
    ['When is the left ventricle mainly perfused?', 'In diastole, when the wall is relaxed and its vessels are not compressed.'],
    ['Which layer becomes ischemic first, and why?', 'The subendocardium: it is compressed the most and lies furthest along the supply.'],
    ['Which artery supplies the anterior wall and septum?', 'The left anterior descending artery (LAD).'],
    ['O₂ delivery formula?', 'Coronary blood flow × arterial O₂ content.'],
    ['How does the heart meet extra oxygen demand?', 'By raising coronary flow. Extraction is already near maximal at rest.'],
    ['Explain coronary steal.', 'Ischemic vessels are already maximally dilated; a vasodilator opens healthy vessels and diverts blood to them.'],
    ['Why does relaxation fail early in ischemia?', 'SERCA needs ATP to remove calcium from the cytosol.'],
    ['How does acidosis weaken contraction?', 'H⁺ competes with Ca²⁺ for troponin C.'],
    ['What is the chemical imbalance in Prinzmetal angina?', 'Low NO and prostacyclin; high endothelin-1 and thromboxane.'],
    ['The heart\'s main fuel at rest?', 'Fatty acids, through β-oxidation (60–90%).']
  ],
  quiz: [
    { q: 'Why does tachycardia provoke angina in a patient with narrowed coronaries?', o: ['Diastole shortens while oxygen demand rises', 'Systole becomes longer', 'Arterial oxygen content falls', 'Coronary veins collapse'], e: 'Supply time falls and demand rises at the same time.' },
    { q: 'An infarction involves the anterior left ventricular wall. Which artery is most likely blocked?', o: ['Left anterior descending', 'Right coronary', 'Posterior interventricular', 'Circumflex'], e: 'The LAD supplies the anterior wall and most of the septum.' },
    { q: 'What is the first mechanical problem in ischemia?', o: ['Impaired relaxation', 'Impaired ejection', 'Valve rupture', 'Wall thinning'], e: 'SERCA needs ATP, so diastolic dysfunction comes before systolic dysfunction.' },
    { q: 'A vasodilator worsens ischemia in one region. This is called:', o: ['Coronary steal', 'Prinzmetal angina', 'The Gregg effect', 'The Anrep effect'], e: 'Healthy vessels dilate and divert flow from vessels that were already fully dilated.' },
    { q: 'Which factor lowers oxygen content without changing coronary flow directly?', o: ['Anemia', 'Coronary spasm', 'Hypotension', 'Plaque rupture'], e: 'Less hemoglobin means less oxygen per ml of blood.' },
    { q: 'Partial depolarization of ischemic cells is caused mainly by:', o: ['Failure of the Na⁺/K⁺ pump', 'Excess SERCA activity', 'Increased β-oxidation', 'Opening of M2 channels'], e: 'Without ATP the pump slows and ion gradients fade.' },
    { q: 'Why can a severely hypertrophied ventricle be ischemic with open coronary arteries?', o: ['Muscle mass outgrows its capillary supply', 'Hemoglobin cannot bind oxygen', 'The coronary sinus is blocked', 'Diastole becomes longer'], e: 'More muscle with the same vessels means longer diffusion distances and higher demand.' },
    { q: 'Prinzmetal angina is caused by:', o: ['Spasm of a large epicardial artery', 'A fixed calcified plaque only', 'Inflammation of the pericardium', 'Low hematocrit'], e: 'It is a functional narrowing, often at rest or at night.' }
  ]
}
];
