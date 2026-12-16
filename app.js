const questionBank = {
  Easy: [
    {topic:"ATOMIC STRUCTURE",q:"Which particle has a negative electric charge?",options:["Proton","Neutron","Electron","Nucleus"],answer:2,explanation:"Electrons carry a negative charge. Protons are positive, while neutrons have no electric charge."},
    {topic:"CHEMICAL BONDING",q:"What type of bond is formed when atoms share pairs of electrons?",options:["Ionic bond","Covalent bond","Metallic bond","Hydrogen bond"],answer:1,explanation:"A covalent bond forms when atoms share one or more pairs of electrons."},
    {topic:"PERIODIC TABLE",q:"Which element has the chemical symbol O?",options:["Gold","Oxygen","Osmium","Hydrogen"],answer:1,explanation:"The chemical symbol O represents oxygen, an element essential for respiration and many chemical reactions."},
    {topic:"STATES OF MATTER",q:"What is the process called when a liquid changes into a gas?",options:["Freezing","Condensation","Melting","Vaporization"],answer:3,explanation:"Vaporization is the change from liquid to gas. Evaporation and boiling are two forms of vaporization."},
    {topic:"CHEMICAL FORMULAS",q:"What is the chemical formula of water?",options:["CO₂","H₂O","NaCl","O₂"],answer:1,explanation:"A water molecule contains two hydrogen atoms bonded to one oxygen atom, giving the formula H₂O."},
    {topic:"ACIDS AND BASES",q:"A solution with a pH of 3 is best described as:",options:["Acidic","Neutral","Basic","A pure metal"],answer:0,explanation:"A pH below 7 indicates an acidic solution. A pH of 3 is therefore acidic."},
    {topic:"PERIODIC TABLE",q:"Which of these is a noble gas?",options:["Sodium","Chlorine","Neon","Calcium"],answer:2,explanation:"Neon is a Group 18 noble gas. Its outer electron shell is filled, making it relatively unreactive."},
    {topic:"CHEMICAL REACTIONS",q:"What is the usual product when an acid reacts with a base?",options:["Salt and water","Oxygen and hydrogen","Only carbon dioxide","A pure element"],answer:0,explanation:"In a typical acid-base neutralization reaction, an acid and a base react to form salt and water."},
    {topic:"MEASUREMENTS",q:"What is the SI base unit for the amount of substance?",options:["Gram","Mole","Liter","Kelvin"],answer:1,explanation:"The mole (mol) is the SI base unit for amount of substance."},
    {topic:"ATOMIC STRUCTURE",q:"Where are protons and neutrons located in an atom?",options:["In the electron cloud","In chemical bonds","In the nucleus","Outside the atom"],answer:2,explanation:"Protons and neutrons are found in the dense central nucleus. Electrons occupy the surrounding electron cloud."},
    {topic:"CHEMICAL BONDING",q:"Which element commonly forms a 1+ ion?",options:["Sodium","Oxygen","Fluorine","Neon"],answer:0,explanation:"Sodium is a Group 1 metal and commonly loses one electron to form Na⁺."},
    {topic:"STATES OF MATTER",q:"What happens to the average kinetic energy of particles when temperature increases?",options:["It decreases","It stays exactly the same","It increases","It becomes zero"],answer:2,explanation:"Temperature is related to the average kinetic energy of particles. Higher temperature means greater average kinetic energy."},
    {topic:"CHEMICAL FORMULAS",q:"What does the subscript 2 in CO₂ indicate?",options:["Two carbon atoms","Two oxygen atoms","Two molecules of carbon","A charge of 2+"],answer:1,explanation:"The subscript 2 applies to oxygen, indicating two oxygen atoms in each carbon dioxide molecule."},
    {topic:"ACIDS AND BASES",q:"What is the pH of a neutral aqueous solution at 25°C?",options:["0","7","10","14"],answer:1,explanation:"At 25°C, a neutral aqueous solution has a pH of 7."},
    {topic:"CHEMICAL REACTIONS",q:"Which law states that matter is not created or destroyed in a chemical reaction?",options:["Law of conservation of mass","Boyle's law","Charles's law","Periodic law"],answer:0,explanation:"The law of conservation of mass states that the total mass remains constant during a chemical reaction."},
    {topic:"PERIODIC TABLE",q:"Which group contains the alkali metals?",options:["Group 1","Group 2","Group 17","Group 18"],answer:0,explanation:"Group 1 contains the alkali metals, such as lithium, sodium, and potassium."},
    {topic:"MEASUREMENTS",q:"Which instrument is commonly used to measure the volume of a liquid in a lab?",options:["Balance","Graduated cylinder","Thermometer","Stopwatch"],answer:1,explanation:"A graduated cylinder is designed to measure liquid volume with marked graduations."},
    {topic:"ATOMIC STRUCTURE",q:"The atomic number of an element is equal to the number of:",options:["Neutrons","Protons","Protons plus neutrons","Electron shells"],answer:1,explanation:"The atomic number is defined as the number of protons in the nucleus of an atom."},
    {topic:"CHEMICAL BONDING",q:"Which type of element tends to form cations by losing electrons?",options:["Nonmetals","Noble gases","Metals","Halogens only"],answer:2,explanation:"Metals tend to lose valence electrons and form positively charged ions called cations."},
    {topic:"CHEMICAL REACTIONS",q:"In a chemical equation, what do the coefficients represent?",options:["The number of atoms in one element","Relative amounts of substances","The temperature","The reaction time"],answer:1,explanation:"Coefficients indicate the relative numbers of molecules or moles of each substance in a balanced equation."}
  ],
  Medium: [
    {topic:"STOICHIOMETRY",q:"How many moles are present in 18 g of H₂O? (Molar mass = 18 g/mol)",options:["0.5 mol","1.0 mol","2.0 mol","18 mol"],answer:1,explanation:"Moles = mass ÷ molar mass = 18 g ÷ 18 g/mol = 1.0 mol."},
    {topic:"ATOMIC STRUCTURE",q:"How many electrons can occupy a single orbital?",options:["1","2","6","8"],answer:1,explanation:"According to the Pauli exclusion principle, an orbital can hold a maximum of two electrons with opposite spins."},
    {topic:"CHEMICAL BONDING",q:"Which molecule has a polar covalent bond?",options:["H₂","Cl₂","HCl","N₂"],answer:2,explanation:"HCl has a polar covalent bond because chlorine attracts the shared electrons more strongly than hydrogen."},
    {topic:"ACIDS AND BASES",q:"What is the pH of a 1.0 × 10⁻³ M HCl solution, assuming complete dissociation?",options:["1","2","3","11"],answer:2,explanation:"HCl is a strong acid, so [H⁺] = 1.0 × 10⁻³ M. pH = −log[H⁺] = 3."},
    {topic:"CHEMICAL EQUATIONS",q:"What is the coefficient of O₂ when the equation C₃H₈ + O₂ → CO₂ + H₂O is balanced using the smallest whole numbers?",options:["3","4","5","6"],answer:2,explanation:"The balanced equation is C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. The coefficient of O₂ is 5."},
    {topic:"PERIODIC TRENDS",q:"Which atom has the largest atomic radius among Li, Na, and K?",options:["Li","Na","K","They are equal"],answer:2,explanation:"Atomic radius generally increases down a group because additional electron shells are added. Potassium is lowest in the group."},
    {topic:"GASES",q:"At constant temperature, what happens to the pressure of a gas if its volume is halved?",options:["It is halved","It doubles","It remains constant","It becomes zero"],answer:1,explanation:"Boyle's law states that pressure is inversely proportional to volume at constant temperature. Halving volume doubles pressure."},
    {topic:"CHEMICAL BONDING",q:"What is the molecular geometry of methane (CH₄)?",options:["Linear","Trigonal planar","Tetrahedral","Bent"],answer:2,explanation:"Four bonding electron pairs around carbon arrange tetrahedrally to minimize repulsion."},
    {topic:"THERMOCHEMISTRY",q:"A reaction releases heat to its surroundings. How is the reaction classified?",options:["Endothermic","Exothermic","Isothermal only","Adiabatic"],answer:1,explanation:"An exothermic reaction releases heat to its surroundings and has a negative enthalpy change (ΔH < 0)."},
    {topic:"EQUILIBRIUM",q:"For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens when more H₂ is added at equilibrium?",options:["Equilibrium shifts left","Equilibrium shifts right","K increases","The reaction stops"],answer:1,explanation:"By Le Châtelier's principle, adding a reactant shifts equilibrium toward products to consume some of the added H₂."},
    {topic:"REDOX",q:"What is the oxidation number of sulfur in SO₄²⁻?",options:["+2","+4","+6","+8"],answer:2,explanation:"Oxygen is usually −2. Let sulfur be x: x + 4(−2) = −2, so x = +6."},
    {topic:"SOLUTIONS",q:"What is the molarity of a solution containing 0.50 mol solute in 2.0 L solution?",options:["0.10 M","0.25 M","1.0 M","4.0 M"],answer:1,explanation:"Molarity = moles ÷ volume = 0.50 mol ÷ 2.0 L = 0.25 M."},
    {topic:"KINETICS",q:"Which change generally increases the rate of a reaction?",options:["Lowering temperature","Decreasing concentration","Adding a suitable catalyst","Increasing particle size of a solid reactant"],answer:2,explanation:"A catalyst provides an alternative pathway with lower activation energy, increasing reaction rate."},
    {topic:"PERIODIC TRENDS",q:"Which element is the most electronegative?",options:["Sodium","Carbon","Oxygen","Fluorine"],answer:3,explanation:"Fluorine is the most electronegative element on the periodic table."},
    {topic:"GASES",q:"Which gas law relates volume and absolute temperature at constant pressure?",options:["Boyle's law","Charles's law","Dalton's law","Avogadro's law"],answer:1,explanation:"Charles's law states that gas volume is directly proportional to absolute temperature at constant pressure."},
    {topic:"ACIDS AND BASES",q:"What is the conjugate base of H₂CO₃ after it donates one proton?",options:["CO₃²⁻","HCO₃⁻","H₃CO₃⁺","OH⁻"],answer:1,explanation:"When carbonic acid (H₂CO₃) donates one H⁺, it forms bicarbonate (HCO₃⁻)."},
    {topic:"THERMOCHEMISTRY",q:"What is the unit commonly used for molar enthalpy change?",options:["J/K","kJ/mol","mol/L","g/mol"],answer:1,explanation:"Molar enthalpy change is an energy change per mole of reaction, commonly expressed in kJ/mol."},
    {topic:"CHEMICAL BONDING",q:"Which intermolecular force is especially important between water molecules?",options:["London dispersion only","Hydrogen bonding","Ionic bonding","Metallic bonding"],answer:1,explanation:"Water molecules form hydrogen bonds because hydrogen is bonded to highly electronegative oxygen."},
    {topic:"EQUILIBRIUM",q:"What does a catalyst change in a system at equilibrium?",options:["The equilibrium constant","The equilibrium composition","The time needed to reach equilibrium","The reaction enthalpy"],answer:2,explanation:"A catalyst speeds up both forward and reverse reactions, helping equilibrium be reached faster without changing its position or K."},
    {topic:"STOICHIOMETRY",q:"How many molecules are in 1 mole of a substance?",options:["3.00 × 10⁸","6.02 × 10²³","1.00 × 10³","9.81"],answer:1,explanation:"One mole contains Avogadro's number of entities, approximately 6.022 × 10²³."}
  ],
  Hard: [
    {topic:"EQUILIBRIUM",q:"For N₂O₄(g) ⇌ 2NO₂(g), Kc = 0.20. If [N₂O₄] = 1.0 M and [NO₂] = 0.10 M, what is Qc and the direction of shift?",options:["0.010; shifts right","0.20; already at equilibrium","5.0; shifts left","0.50; shifts right"],answer:0,explanation:"Qc = [NO₂]²/[N₂O₄] = (0.10)²/1.0 = 0.010. Since Qc < Kc (0.20), the reaction shifts right."},
    {topic:"ACIDS AND BASES",q:"A weak acid HA has Ka = 1.0 × 10⁻⁵. What is the approximate pH of a 0.10 M solution?",options:["2.0","3.0","5.0","6.0"],answer:1,explanation:"For a weak acid, [H⁺] ≈ √(Ka × C) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ M. Thus pH ≈ 3.0."},
    {topic:"THERMODYNAMICS",q:"At constant temperature and pressure, which condition indicates a spontaneous process?",options:["ΔG > 0","ΔG = 0","ΔG < 0","ΔH must be positive"],answer:2,explanation:"A process is spontaneous at constant temperature and pressure when its Gibbs free-energy change is negative (ΔG < 0)."},
    {topic:"ELECTROCHEMISTRY",q:"For a galvanic cell, which statement about the cell potential is correct for a spontaneous reaction?",options:["E°cell is negative","E°cell is positive","E°cell is always zero","It does not relate to spontaneity"],answer:1,explanation:"A spontaneous galvanic cell reaction has a positive standard cell potential. This is consistent with ΔG° = −nFE°cell."},
    {topic:"KINETICS",q:"For a first-order reaction, how does the half-life depend on the initial concentration?",options:["It is directly proportional","It is inversely proportional","It is independent","It is proportional to the square"],answer:2,explanation:"For a first-order reaction, t₁/₂ = 0.693/k, so the half-life does not depend on the initial concentration."},
    {topic:"ATOMIC STRUCTURE",q:"Which set of quantum numbers is not allowed for an electron?",options:["n=2, l=1, mₗ=0","n=3, l=2, mₗ=−2","n=2, l=2, mₗ=0","n=4, l=0, mₗ=0"],answer:2,explanation:"For a given principal quantum number n, l must be an integer from 0 to n−1. If n=2, l can only be 0 or 1."},
    {topic:"THERMOCHEMISTRY",q:"A reaction has ΔH = +40 kJ/mol and ΔS = +150 J/(mol·K). Above approximately what temperature does it become spontaneous?",options:["Below 100 K","Above 267 K","At all temperatures","Never"],answer:1,explanation:"At the threshold ΔG = ΔH − TΔS = 0, so T = ΔH/ΔS = 40,000 J/mol ÷ 150 J/(mol·K) ≈ 267 K. It is spontaneous above this temperature."},
    {topic:"EQUILIBRIUM",q:"If Kp = Kc(RT)^Δn for a gas reaction, what is Δn?",options:["Moles of gaseous products minus moles of gaseous reactants","Total moles of all substances","Moles of liquid products minus reactants","The reaction order"],answer:0,explanation:"Δn is the difference between the total stoichiometric coefficients of gaseous products and gaseous reactants."},
    {topic:"ELECTROCHEMISTRY",q:"In a galvanic cell, where does oxidation occur?",options:["Cathode","Salt bridge","Anode","Electrolyte surface only"],answer:2,explanation:"Oxidation occurs at the anode in both galvanic and electrolytic cells. Reduction occurs at the cathode."},
    {topic:"SOLUTIONS",q:"What happens to the boiling point of a solvent when a nonvolatile solute is dissolved in it?",options:["It decreases","It increases","It remains unchanged","It becomes 0°C"],answer:1,explanation:"A nonvolatile solute lowers the solvent's vapor pressure, so a higher temperature is needed for the solution to boil."},
    {topic:"REDOX",q:"In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is the reducing agent?",options:["Cu²⁺","Zn","Zn²⁺","Cu"],answer:1,explanation:"Zn loses electrons and is oxidized. The species that is oxidized acts as the reducing agent because it donates electrons."},
    {topic:"KINETICS",q:"The rate constant doubles when temperature rises from 300 K to 310 K. Which equation is used to analyze this temperature dependence?",options:["Henderson–Hasselbalch equation","Arrhenius equation","Nernst equation","Ideal gas equation"],answer:1,explanation:"The Arrhenius equation, k = Ae^(−Ea/RT), describes how the rate constant depends on temperature."},
    {topic:"ACIDS AND BASES",q:"At the half-equivalence point of a weak acid-strong base titration, which relationship holds?",options:["pH = 7","pH = pKa","[HA] = 0","pOH = pKa"],answer:1,explanation:"At the half-equivalence point, half of the weak acid has been converted to its conjugate base, so [HA] = [A⁻]. The Henderson–Hasselbalch equation gives pH = pKa."},
    {topic:"THERMODYNAMICS",q:"Which expression relates Gibbs free energy to enthalpy and entropy?",options:["ΔG = ΔH + TΔS","ΔG = ΔH − TΔS","ΔG = TΔH − ΔS","ΔG = ΔS − TΔH"],answer:1,explanation:"The Gibbs free-energy relationship is ΔG = ΔH − TΔS at constant temperature and pressure."},
    {topic:"CHEMICAL BONDING",q:"According to molecular orbital theory, what is the bond order of O₂?",options:["1","1.5","2","3"],answer:2,explanation:"O₂ has 10 bonding and 6 antibonding valence electrons in its molecular orbital description. Bond order = (10−6)/2 = 2."},
    {topic:"EQUILIBRIUM",q:"For an exothermic forward reaction, what happens to the equilibrium constant when temperature increases?",options:["It increases","It decreases","It remains unchanged","It becomes zero"],answer:1,explanation:"Heat can be treated as a product in an exothermic forward reaction. Increasing temperature shifts equilibrium toward reactants, so K decreases."},
    {topic:"ELECTROCHEMISTRY",q:"What is the relationship between standard Gibbs energy and standard cell potential?",options:["ΔG° = nFE°cell","ΔG° = −nFE°cell","ΔG° = E°cell/nF","ΔG° = −E°cell"],answer:1,explanation:"The relationship is ΔG° = −nFE°cell, where n is the number of electrons transferred and F is Faraday's constant."},
    {topic:"STOICHIOMETRY",q:"A reaction has a theoretical yield of 10.0 g and an actual yield of 8.0 g. What is the percent yield?",options:["20%","80%","80%","125%"],answer:2,explanation:"Percent yield = (actual yield ÷ theoretical yield) × 100 = (8.0 ÷ 10.0) × 100 = 80%."},
    {topic:"ATOMIC STRUCTURE",q:"Which principle explains why two electrons in the same orbital must have opposite spins?",options:["Hund's rule","Pauli exclusion principle","Aufbau principle","Heisenberg uncertainty principle"],answer:1,explanation:"The Pauli exclusion principle states that no two electrons in an atom can have the same set of four quantum numbers."},
    {topic:"SOLUTIONS",q:"Which solution has the greatest boiling-point elevation, assuming ideal behavior and equal molality?",options:["0.1 m glucose","0.1 m NaCl","0.1 m CaCl₂","All are equal"],answer:2,explanation:"Boiling-point elevation is ΔTb = iKbm. CaCl₂ ideally produces three ions per formula unit (i≈3), giving the greatest elevation among these choices."}
  ]
};

const STORAGE_KEY = "exammate-session";
const letters = ["A","B","C","D"];
function saveSession(session){sessionStorage.setItem(STORAGE_KEY,JSON.stringify(session));}
function loadSession(){try{return JSON.parse(sessionStorage.getItem(STORAGE_KEY));}catch{return null;}}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startSession(difficulty,count,questionsOverride=null){
  const pool=questionsOverride || questionBank[difficulty] || questionBank.Easy;
  const chosen=shuffle(pool).slice(0,Math.min(count,pool.length));
  const session={difficulty,count:chosen.length,questions:chosen,answers:Array(chosen.length).fill(null),current:0};
  saveSession(session);window.location.href="quiz.html";
}
function setupHome(){
  const difficultyButtons=[...document.querySelectorAll("#difficulty-options .choice")];
  const countButtons=[...document.querySelectorAll("#count-options .count-option")];
  if(!difficultyButtons.length)return;
  let difficulty="Easy",count=5;
  difficultyButtons.forEach(btn=>btn.addEventListener("click",()=>{difficulty=btn.dataset.value;difficultyButtons.forEach(b=>{const active=b===btn;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});}));
  countButtons.forEach(btn=>btn.addEventListener("click",()=>{count=Number(btn.dataset.value);countButtons.forEach(b=>{const active=b===btn;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});}));
  document.querySelector("#start-quiz").addEventListener("click",()=>startSession(difficulty,count));
}
function setupQuiz(){
  const text=document.querySelector("#question-text");if(!text)return;
  let session=loadSession();
  if(!session||!session.questions?.length){window.location.href="index.html";return;}
  const $=id=>document.getElementById(id);
  function render(){
    const i=session.current,q=session.questions[i];
    $("quiz-difficulty").textContent=session.difficulty;
    $("question-count").textContent=`QUESTION ${i+1} OF ${session.questions.length}`;
    $("progress-fill").style.width=`${((i+1)/session.questions.length)*100}%`;
    $("question-topic").textContent=q.topic;
    $("question-points").textContent="1 POINT";
    text.textContent=q.q;
    $("answer-options").innerHTML="";
    q.options.forEach((option,index)=>{
      const button=document.createElement("button");button.type="button";button.className="answer-option"+(session.answers[i]===index?" selected":"");
      button.setAttribute("aria-pressed",String(session.answers[i]===index));
      const letter=document.createElement("span");letter.className="answer-letter";letter.textContent=letters[index];
      const label=document.createElement("span");label.textContent=option;
      button.append(letter,label);
      button.addEventListener("click",()=>{session.answers[i]=index;saveSession(session);render();});
      $("answer-options").append(button);
    });
    $("previous-button").disabled=i===0;
    $("next-button").hidden=i===session.questions.length-1;
    $("submit-button").hidden=i!==session.questions.length-1;
  }
  $("previous-button").addEventListener("click",()=>{if(session.current>0){session.current--;saveSession(session);render();}});
  $("next-button").addEventListener("click",()=>{if(session.current<session.questions.length-1){session.current++;saveSession(session);render();}});
  $("submit-button").addEventListener("click",()=>{
    const unanswered=session.answers.filter(a=>a===null).length;
    if(unanswered>0&&!confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`))return;
    session.submittedAt=Date.now();saveSession(session);window.location.href="results.html";
  });
  render();
}
function setupResults(){
  const list=document.querySelector("#review-list");if(!list)return;
  const session=loadSession();
  if(!session||!session.questions?.length){window.location.href="index.html";return;}
  const $=id=>document.getElementById(id);
  const correct=session.questions.filter((q,i)=>session.answers[i]===q.answer).length;
  const total=session.questions.length,wrong=total-correct,percent=Math.round(correct/total*100);
  $("score-percent").textContent=`${percent}%`;$("score-value").textContent=correct;$("score-total").textContent=`/ ${total}`;
  $("correct-count").textContent=correct;$("incorrect-count").textContent=wrong;
  $("score-ring").style.background=`conic-gradient(var(--blue) ${percent*3.6}deg,#edf1f8 0deg)`;
  $("result-heading").textContent=percent===100?"Perfect score!":percent>=80?"Excellent work!":percent>=60?"Good progress!":"Keep practicing!";
  $("review-count").textContent=`${total} QUESTIONS`;
  list.innerHTML="";
  session.questions.forEach((q,i)=>{
    const isCorrect=session.answers[i]===q.answer;
    const article=document.createElement("article");article.className=`review-item ${isCorrect?"correct":"incorrect"}`;
    const head=document.createElement("div");head.className="review-head";
    const topic=document.createElement("span");topic.className="review-topic";topic.textContent=`QUESTION ${i+1} · ${q.topic}`;
    const status=document.createElement("span");status.className="review-status";status.textContent=isCorrect?"✓ Correct":"✕ Incorrect";
    head.append(topic,status);
    const question=document.createElement("h3");question.className="review-question";question.textContent=q.q;
    const userAnswer=document.createElement("p");userAnswer.className="review-answer";
    userAnswer.innerHTML=`Your answer: <strong>${session.answers[i]===null?"Not answered":letters[session.answers[i]]+". "+escapeHTML(q.options[session.answers[i]])}</strong>`;
    const correctAnswer=document.createElement("p");correctAnswer.className="review-answer";correctAnswer.innerHTML=`Correct answer: <strong>${letters[q.answer]}. ${escapeHTML(q.options[q.answer])}</strong>`;
    const explanation=document.createElement("div");explanation.className="explanation";explanation.innerHTML=`<b>Explanation</b><br>${escapeHTML(q.explanation)}`;
    article.append(head,question,userAnswer,correctAnswer,explanation);list.append(article);
  });
  $("retry-all").addEventListener("click",()=>startSession(session.difficulty,session.count));
  $("retry-wrong").addEventListener("click",()=>{
    const wrongQuestions=session.questions.filter((q,i)=>session.answers[i]!==q.answer);
    if(!wrongQuestions.length){alert("Great job! You have no incorrect answers to retry.");return;}
    startSession(session.difficulty,wrongQuestions.length,wrongQuestions);
  });
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.addEventListener("DOMContentLoaded",()=>{setupHome();setupQuiz();setupResults();});
