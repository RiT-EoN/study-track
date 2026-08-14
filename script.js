// --- Data Source ---
const scheduleData = [
  { day: 1, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Basic terminology", "Elementary data organization", "Operations: Insertion, Deletion, Traversal", "Intro to algorithm analysis"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Basic org of stored-program computer", "Operation sequence for execution", "Role of OS, Compiler, Assembler"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Classes of amplifiers (A, B, AB, C)", "Basic concepts, Power, Efficiency"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Sequence & Series", "Convergence of sequence", "Convergence of series"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Economic decision making overview", "Problems in decision making", "Role of engineering economics", "Decision-making process"] } ] },
  { day: 2, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Time & Space complexity", "Time-space trade-off", "Asymptotic notation: Big-O, Big-Ω, Big-Θ"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Fetch, Decode, Execute cycles", "Operator, Operand", "Registers & Storage"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Feedback concept", "Oscillation & Oscillator concepts"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Tests for convergence", "Basic convergence problems", "Power series"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Fixed cost & Variable cost", "Marginal cost & Average cost"] } ] },
  { day: 3, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Linear search algorithm", "Best, Worst & Average cases", "Complexity analysis"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Instruction format & Set", "Addressing modes"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Phase-shift oscillator working", "Frequency concept", "Conditions for oscillation"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Taylor's series & Taylor expansion", "Standard Taylor problems"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Sunk cost & Opportunity cost", "Recurring vs Non-recurring cost"] } ] },
  { day: 4, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Binary search algorithm & conditions", "Complexity comparison: Linear vs Binary"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Number systems", "Fixed-point representation", "Floating-point representation"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Wien Bridge oscillator working", "Basic frequency relation"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Series for Exponential functions", "Trigonometric & Logarithmic series"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Incremental cost & Cash cost", "Book cost & Life-cycle cost"] } ] },
  { day: 5, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Stack ADT & Terminology", "Push, Pop operations", "Complexity of stack operations"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Arithmetic representation concepts", "Overflow & Underflow detection"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Astable multivibrator working", "Monostable multivibrator working"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Revision of Unit 1", "Power-series & Taylor-series problems"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Types of cost estimates", "Per-unit model & Segmenting model"] } ] },
  { day: 6, week: 1, label: "Foundation", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Stack applications", "Infix, Postfix, Prefix conversions", "Expression evaluation"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Ripple-carry adder principle", "Carry propagation delay"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Schmitt trigger", "555 Timer operation & applications"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Unit 1 comprehensive problem practice"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Cost indexes", "Power-sizing model", "Learning curve"] } ] },
  { day: 7, week: 1, label: "Week 1 Revision", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Revise: Big-O/Ω/Θ, Linear/Binary search, Stack ADT"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Revise: Stored-program, Cycles, Addressing, Numbers"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Revise: Amplifiers, Feedback, Oscillators, 555 Timer"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Revise entire Unit 1 calculus and series"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Revise all Unit 1 cost estimation concepts"] } ] },
  { day: 8, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Queue ADT & Simple queue", "Enqueue & Dequeue operations"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Carry-look-ahead adder", "Ripple-carry vs Carry-look-ahead comparison"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Binary system & arithmetic", "Decimal ↔ Binary conversions"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Limit & Continuity fundamentals", "Basic derivative problems"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Cash flow & Diagrams", "Categories of cash flow"] } ] },
  { day: 9, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Circular queue operations", "Advantages & Complexity analysis"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["ALU design concepts", "ALU arithmetic operations"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["BCD, ASCII, EBCDIC, Gray code", "Code conversions"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["First-order & Higher-order partial derivatives"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Time value of money", "Interest calculations"] } ] },
  { day: 10, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Priority queue operations", "Comparison: Simple vs Circular vs Priority"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Fixed-point multiplication", "Booth's algorithm"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Signed binary representation", "1's & 2's complement arithmetic"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Chain rule & Composite functions", "Partial derivative applications"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Equivalence & Debt repayment", "Nominal vs Effective interest"] } ] },
  { day: 11, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Linked list introduction", "Memory representation", "Singly linked list traversal & search"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Restoring division algorithm"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Boolean algebra laws & basic identities"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Implicit function & Jacobian"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Cash-flow and interest problem solving"] } ] },
  { day: 12, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Singly linked list insertion & deletion algorithms", "Time complexity analysis"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Non-restoring division", "Restoring vs Non-restoring comparison"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Venn diagrams", "SOP & POS canonical forms"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Directional derivative & Total derivative"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Cash flow + interest revision"] } ] },
  { day: 13, week: 2, label: "Core Concepts", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Linked representation of stack & queue", "Header nodes concept"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Floating-point representation", "IEEE-754 standard format"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Boolean expression minimization (Algebraic)"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Maxima, Minima, and Saddle points"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Rate-of-return analysis", "Salvage value & Annual cash flow"] } ] },
  { day: 14, week: 2, label: "Week 2 Revision", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Revise: Queues, Singly Linked Lists, Linked Stack/Queue"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Revise: ALU, Booth's, Restoring/Non-restoring, IEEE-754"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Revise: Binary codes, Complements, Boolean algebra"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Revise: Partial derivatives, Jacobian, Extrema"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Revise: Unit 1 & Unit 2 problem sets"] } ] },
  { day: 15, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Doubly linked list representation", "Traversal, Insertion, Deletion"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Memory unit & Organization", "CPU-memory interfacing"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Combinational circuits", "Half adder & Full adder"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Gradient, Curl, and Divergence"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Internal Rate of Return (IRR) calculation"] } ] },
  { day: 16, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Circular linked list", "Traversal, Insertion, Deletion"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Static vs Dynamic memory (SRAM vs DRAM)", "Memory hierarchy"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Half subtractor & Full subtractor"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Double integrals (Cartesian coordinates)"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Incremental analysis", "Choosing the best alternative"] } ] },
  { day: 17, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Tree terminology (Root, Leaf, Degree, Height, Depth)", "Binary tree concepts"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Associative memory organization"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Encoder & Decoder design"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Double integrals (Polar coordinates)"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Future worth analysis", "Benefit-cost ratio (B/C)"] } ] },
  { day: 18, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Binary tree traversal: Preorder, Inorder, Postorder"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Cache memory concept & organization basics"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Comparator & Multiplexer (MUX)"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Triple integrals problem practice"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Sensitivity analysis", "Break-even analysis"] } ] },
  { day: 19, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Binary Search Tree (BST)", "BST Search, Insertion, Deletion"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Virtual memory concept & purpose"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Demultiplexer (DEMUX)", "Parity generator"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Change of order of integration"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Inflation causes, effects, & price changes"] } ] },
  { day: 20, week: 3, label: "Heavy Topics", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Threaded binary tree & traversal"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Datapath, Read/Write cycles, CPU-Memory interaction"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Sequential circuits: Latch vs Flip-Flop", "SR Flip-Flop"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Change of variables: Cartesian ↔ Polar"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Price indexes: Composite vs Commodity"] } ] },
  { day: 21, week: 3, label: "Week 3 Revision", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Deep review: Linked lists (DLL/CLL) + Trees & BST"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Review: Memory Hierarchy, Cache, Virtual Memory"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Review: Combinational Circuits & SR Latches"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Review: Vector calculus, Double & Triple integrals"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Review: IRR, Break-even, Inflation indices"] } ] },
  { day: 22, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["AVL tree balance factor", "Rotations: LL, RR, LR, RL", "AVL insertion"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Control unit design: Hardwired control"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["JK Flip-Flop", "D Flip-Flop"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Green's theorem & line integrals"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Present worth analysis"] } ] },
  { day: 23, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["B-Tree & B+ Tree concepts", "Basic operations & applications"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Microprogrammed control unit"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["T Flip-Flop", "JK Master-Slave flip-flop"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Gauss Divergence theorem & basic problems"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Uncertainty in future events", "Probability & Estimates"] } ] },
  { day: 24, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Selection, Bubble & Insertion sort", "Complexity comparisons"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Instruction pipelining concepts & hazards"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Registers: SISO, SIPO, PISO, PIPO"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Stokes' theorem and related problems"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Joint probability & Expected value"] } ] },
  { day: 25, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Quick sort, Merge sort, Heap sort algorithms"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["RISC vs CISC architectures"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Ring counter & Johnson counter"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["1st order ODEs: Exact & Linear differential equations"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Decision trees", "Risk vs Return", "Simulation"] } ] },
  { day: 26, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Sorting algorithms comparison summary", "Hashing techniques & collisions"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["I/O operations: Handshaking, Polled I/O"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["Synchronous & Asynchronous counters", "MOD-N counter"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Bernoulli equation", "Equations solvable for p, y, and x"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Depreciation concepts", "Straight-line depreciation"] } ] },
  { day: 27, week: 4, label: "Finish Everything", modules: [ { subject: "DSA", code: "dsa", duration: "~60 min", items: ["Graph terminology & representations", "BFS & DFS graph search"] }, { subject: "Computer Org", code: "co", duration: "~60 min", items: ["Interrupt handling", "Direct Memory Access (DMA)"] }, { subject: "ADE", code: "ade", duration: "~60 min", items: ["D/A conversion", "R-2-R ladder DAC"] }, { subject: "Mathematics", code: "math", duration: "~60 min", items: ["Clairaut's form", "General & Singular solutions"] }, { subject: "Economics", code: "eco", duration: "~30 min", items: ["Declining-balance depreciation", "Replacement analysis", "Minimum-cost-life"] } ] },
  { day: 28, week: 4, label: "Full Technical Revision", modules: [ { subject: "DSA", code: "dsa", duration: "~90 min", items: ["Complete DSA revision: Search, Stack, Queue, Lists, Trees, Sort, Hash, Graphs"] }, { subject: "Computer Org", code: "co", duration: "~90 min", items: ["Complete CO revision: Architecture, ALU, Memory, Control, Pipeline, I/O"] }, { subject: "ADE", code: "ade", duration: "~90 min", items: ["Complete ADE revision: Amplifiers, Boolean, Combinational, Sequential, Counters, DAC"] } ] },
  { day: 29, week: 4, label: "Math & Economics Completion", modules: [ { subject: "Mathematics", code: "math", duration: "~120 min", items: ["2nd order ODEs: Constant coeffs, D-operator, Variation of params", "Graph Theory: Walk, Path, Circuit, Euler/Hamiltonian", "Spanning Trees: Kruskal's & Prim's algorithms"] }, { subject: "Economics", code: "eco", duration: "~90 min", items: ["Accounting: Balance sheet, Income statement, Ratios", "Cost Accounting: Direct, Indirect & Allocation methods"] } ] },
  { day: 30, week: 4, label: "Master Revision Sheet", modules: [ { subject: "DSA", code: "dsa", duration: "45 min", items: ["Write memory map: Search → Stack → Queue → List → Tree → Sort → Hash → Graph"] }, { subject: "Computer Org", code: "co", duration: "45 min", items: ["Write memory map: CPU → Instruction → ALU → Memory → Control → I/O"] }, { subject: "ADE", code: "ade", duration: "45 min", items: ["Write memory map: Amplifier → Oscillator → Boolean → Combinational → Sequential → Counter → ADC/DAC"] }, { subject: "Mathematics", code: "math", duration: "60 min", items: ["Create Master Formula Sheet (ODEs, Vector calculus, Graph algorithms)"] }, { subject: "Economics", code: "eco", duration: "30 min", items: ["Create Formula Sheet (Costs, Interest, Cash Flow, Depreciation)"] } ] }
];

let currentDay = 1;
let selectedFilter = 'all';

// --- Live Clock Logic ---
function updateClock() {
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12
  
  // Padding single digits
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;
  
  document.getElementById('clockDisplay').innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
  
  // Date format
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('dateDisplay').innerText = now.toLocaleDateString(undefined, dateOptions);
}

// Start clock immediately
setInterval(updateClock, 1000);
updateClock();


// --- Theme Logic ---
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('sem3_theme', newTheme);
  document.getElementById('themeToggleBtn').innerText = newTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// --- Initialization & UI Logic ---
function init() {
  const savedTheme = localStorage.getItem('sem3_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeToggleBtn').innerText = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';

  renderDaysGrid();
  loadDay(1);
  updateOverallProgress();
}

function filterWeek(week, btn) {
  selectedFilter = week;
  document.querySelectorAll('.week-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDaysGrid();
}

function renderDaysGrid() {
  const grid = document.getElementById('daysGrid');
  grid.innerHTML = '';
  scheduleData.forEach(d => {
    if (selectedFilter !== 'all' && d.week != selectedFilter) return;
    const btn = document.createElement('button');
    btn.className = `day-btn ${d.day === currentDay ? 'active' : ''} ${isDayComplete(d.day) ? 'completed' : ''}`;
    btn.innerHTML = `<span>D${d.day}</span>`;
    btn.onclick = () => loadDay(d.day);
    grid.appendChild(btn);
  });
}

function isDayComplete(day) {
  const dayData = scheduleData.find(d => d.day === day);
  if (!dayData) return false;
  let total = 0, checked = 0;
  dayData.modules.forEach((m, mIdx) => {
    m.items.forEach((_, iIdx) => {
      total++;
      if (localStorage.getItem(`sem3_day_${day}_m_${mIdx}_i_${iIdx}`) === 'true') checked++;
    });
  });
  return total > 0 && total === checked;
}

function loadDay(day) {
  currentDay = day;
  const data = scheduleData.find(d => d.day === day);

  document.getElementById('currentDayTitle').innerText = `Day ${data.day}`;
  document.getElementById('currentDaySubtitle').innerText = `Week ${data.week} — ${data.label}`;
  document.getElementById('prevBtn').disabled = day === 1;
  document.getElementById('nextBtn').disabled = day === 30;

  const container = document.getElementById('modulesContainer');
  container.innerHTML = '';

  data.modules.forEach((mod, modIdx) => {
    const card = document.createElement('div');
    card.className = `subject-card ${mod.code}`;
    
    // Add staggered CSS animation delay dynamically
    card.style.animationDelay = `${modIdx * 0.1}s`;

    // Module Dropdown Status Logic (Stored in localStorage)
    const statusKey = `sem3_day_${day}_mod_${modIdx}_status`;
    const savedStatus = localStorage.getItem(statusKey) || 'Pending';
    const formattedStatusClass = savedStatus.replace(/\s+/g, '');

    // Checkbox items (Native <label> approach)
    let itemsHtml = mod.items.map((item, itemIdx) => {
      const key = `sem3_day_${day}_m_${modIdx}_i_${itemIdx}`;
      const isChecked = localStorage.getItem(key) === 'true';
      return `
        <label class="check-item">
          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="updateTaskState('${key}', this)">
          <span>${item}</span>
        </label>
      `;
    }).join('');

    card.innerHTML = `
      <div class="card-header">
        <div class="badge-group">
          <span class="badge ${mod.code}">${mod.subject}</span>
          <span class="duration">${mod.duration}</span>
        </div>
        
        <!-- Daily Subject Status Dropdown -->
        <select class="daily-status-select status-${formattedStatusClass}" onchange="updateModuleStatus('${statusKey}', this)">
          <option value="Pending" ${savedStatus === 'Pending' ? 'selected' : ''}>⚪ Pending</option>
          <option value="Clear" ${savedStatus === 'Clear' ? 'selected' : ''}>🟢 Clear</option>
          <option value="Need Revision" ${savedStatus === 'Need Revision' ? 'selected' : ''}>🟡 Need Revision</option>
          <option value="Restudy" ${savedStatus === 'Restudy' ? 'selected' : ''}>🔴 Restudy</option>
        </select>
      </div>
      <ul class="checklist">${itemsHtml}</ul>
    `;
    container.appendChild(card);
  });

  // Re-trigger day banner animation
  const banner = document.querySelector('.day-banner');
  banner.classList.remove('animate-slide-up');
  void banner.offsetWidth; // trigger reflow to restart animation
  banner.classList.add('animate-slide-up');

  renderDaysGrid();
}

// Handles Native Checkbox Check / Uncheck
function updateTaskState(key, checkbox) {
  localStorage.setItem(key, checkbox.checked);
  updateOverallProgress();
  renderDaysGrid();
}

// Handles the "Clear / Need Revision / Restudy" Dropdowns
function updateModuleStatus(key, selectElement) {
  const val = selectElement.value;
  localStorage.setItem(key, val);
  
  // Update visual border color on the dropdown itself
  selectElement.className = `daily-status-select status-${val.replace(/\s+/g, '')}`;
}

function navigateDay(delta) {
  const target = currentDay + delta;
  if (target >= 1 && target <= 30) loadDay(target);
}

function updateOverallProgress() {
  let total = 0, checked = 0, completedDays = 0;
  scheduleData.forEach(d => {
    let dayTotal = 0, dayChecked = 0;
    d.modules.forEach((m, mIdx) => {
      m.items.forEach((_, iIdx) => {
        total++; dayTotal++;
        if (localStorage.getItem(`sem3_day_${d.day}_m_${mIdx}_i_${iIdx}`) === 'true') { checked++; dayChecked++; }
      });
    });
    if (dayTotal > 0 && dayTotal === dayChecked) completedDays++;
  });
  const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
  document.getElementById('overallProgress').style.width = `${pct}%`;
  document.getElementById('progressText').innerText = `${pct}%`;
  document.getElementById('completedDaysBadge').innerText = `${completedDays}/30 Days Done`;
}

window.onload = init;