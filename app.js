// Branch Definitions & Classic Colors
const BRANCHES = {
  CS: { name: 'Computer Science', code: 'CS', color: '#2563eb' },
  DS: { name: 'Data Science', code: 'DS', color: '#0284c7' },
  Agri: { name: 'Agriculture', code: 'Agri', color: '#16a34a' },
  Aero: { name: 'Aerospace Engineering', code: 'Aero', color: '#d97706' },
  Mech: { name: 'Mechanical Engineering', code: 'Mech', color: '#dc2626' },
  EEE: { name: 'Electrical & Electronics', code: 'EEE', color: '#7c3aed' },
  ECE: { name: 'Electronics & Communication', code: 'ECE', color: '#db2777' }
};

// Default Problem Statements Pool with sequential IDs PS-1 to PS-20
const DEFAULT_PROBLEMS = [
  {
    id: 'PS-1',
    title: 'Autonomous Crop Disease Detection & Targeted Spraying Drone',
    description: 'Develop an automated drone system using Computer Vision to detect crop leaf diseases and dynamically spray pesticides only on affected areas.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-2',
    title: 'Soil Moisture & Micro-Climate Yield Prediction Dashboard',
    description: 'Create a predictive analytics system combining IoT soil telemetry and satellite data to forecast crop yield and optimal watering schedules.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-3',
    title: 'Biomimetic Flapping-Wing Micro Air Vehicle (MAV)',
    description: 'Design a lightweight biomimetic flapping-wing micro drone with optimized mechanical linkage for field surveillance.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-4',
    title: 'Wearable Heat Stress & Safety Monitor for Field Workers',
    description: 'Build a low-power wearable device using TinyML that monitors body temperature and gas exposure, alerting emergency teams over LoRaWAN.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-5',
    title: 'Solar-Assisted Smart Electric Farm Tractor Drivetrain',
    description: 'Engineered hybrid energy management and regenerative braking system for small-scale electric agricultural vehicles.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-6',
    title: 'Crop Drought-Resistance Genome Alignment Algorithm',
    description: 'Implement a high-performance algorithm to match crop genomic sequences against drought-resistant genetic markers.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-7',
    title: 'Satellite Multispectral Mapping for Crop Health & Irrigation',
    description: 'Process satellite thermal and multispectral feeds to detect crop water stress and vegetation index across farm zones.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-8',
    title: 'Smart Rural Microgrid Automatic Fault Isolation System',
    description: 'Design a self-healing microgrid controller that detects power line faults and switches to solar backup automatically.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-9',
    title: 'Soft Robotic Gripper for Delicate Fruit Harvesting',
    description: 'Develop a pneumatic soft-robotic gripper with force sensors for non-damaging automated fruit picking.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-10',
    title: 'Decentralized Blockchain Agricultural Supply Chain Tracker',
    description: 'Build a transparent traceability web portal linking farm harvest logs, storage temperature, and shipment smart contracts.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-11',
    title: 'Automated Hydroponic Nutrient & pH Dosing Controller',
    description: 'Design an automated vertical farm controller that measures chemical NPK ratios and balances water pH levels.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-12',
    title: 'Drone Mesh Network for Agricultural Survey & Comms',
    description: 'Establish a decentralized ad-hoc communication protocol allowing survey drones to communicate without cellular coverage.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-13',
    title: 'Wind Turbine Predictive Vibration Fault Classifier',
    description: 'Analyze vibration telemetry from wind turbine gearboxes to classify mechanical bearing wear before failure.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-14',
    title: 'Aquaponics AI Water Quality Monitor & Aerator',
    description: 'Build a smart water monitoring system to predict ammonia spikes and control automated fish farm aerators.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-15',
    title: 'Heavy Payload Drone Seed Bomb Release Mechanism',
    description: 'Engineer a low-weight electro-mechanical payload release latch capable of dropping seed bombs over re-forestation zones.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-16',
    title: 'Autonomous Field Weed Laser Striker',
    description: 'Combine high-speed computer vision with targeted laser pulses to eliminate weeds without chemical pesticides.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-17',
    title: 'EV Battery Thermal Management for High-Temperature Farming',
    description: 'Design liquid cooling loops and heat sink geometry for electric farm machinery operating in extreme climate.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-18',
    title: 'Real-Time Edge Audio Classifier for Pest & Rodent Detection',
    description: 'Use microphone arrays and edge audio neural networks to detect pest activity in grain storage warehouses.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-19',
    title: 'Autonomous Solar Panel Cleaning Robot for Field Solar Arrays',
    description: 'Build a lightweight crawler robot that cleans dust and soil off agricultural solar panels using minimal water.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  },
  {
    id: 'PS-20',
    title: 'Smart Grain Silo Moisture & Gas Telemetry Network',
    description: 'Deploy wirelessly networked sensor nodes inside silos to detect spoilage gases and prevent crop rot.',
    branches: ['CS', 'DS', 'Agri', 'Aero', 'ECE', 'Mech', 'EEE']
  }
];

// App State
let appState = {
  problems: [],
  assignedTeams: [],
  currentTeam: null,
  isSpinning: false,
  currentFilteredProblems: []
};

// Canvas & Audio
let canvas, ctx;
let currentAngle = 0;
let spinVelocity = 0;
let spinDeceleration = 0.99658; // Deceleration calibrated for ~30 seconds spin duration
let animationFrameId = null;
let audioCtx = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadStoredData();
  initCanvas();
  setupEventListeners();
  updateUI();
});

function loadStoredData() {
  const savedProblems = localStorage.getItem('hackathon_problems_pool_v9');
  if (savedProblems) {
    try {
      appState.problems = JSON.parse(savedProblems);
    } catch (e) {
      appState.problems = [...DEFAULT_PROBLEMS];
    }
  } else {
    appState.problems = [...DEFAULT_PROBLEMS];
    saveProblems();
  }

  const savedAssignments = localStorage.getItem('hackathon_assigned_teams_v9');
  if (savedAssignments) {
    try {
      appState.assignedTeams = JSON.parse(savedAssignments);
    } catch (e) {
      appState.assignedTeams = [];
    }
  }
}

function saveProblems() {
  localStorage.setItem('hackathon_problems_pool_v9', JSON.stringify(appState.problems));
}

function saveAssignments() {
  localStorage.setItem('hackathon_assigned_teams_v9', JSON.stringify(appState.assignedTeams));
}

// Audio Ticker Sound
function playTickSound() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.03);
    
    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.03);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.03);
  } catch (e) {}
}

function playWinSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.2, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.09 + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.25);
    });
  } catch (e) {}
}

// Canvas Wheel Initialization & Drawing
function initCanvas() {
  canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  
  const dpr = window.devicePixelRatio || 1;
  const size = 500;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  drawWheel();
}

// Branch Filtering: Strictly excludes assigned problems by ID
function getFilteredProblems() {
  const b1 = document.getElementById('s1Branch')?.value || '';
  const b2 = document.getElementById('s2Branch')?.value || '';

  // Get claimed problem IDs from assigned teams
  const claimedIds = new Set(appState.assignedTeams.map(t => t.problem?.id));

  // Filter out any claimed problems
  let available = appState.problems.filter(p => !claimedIds.has(p.id));

  if (!b1 && !b2) return available;

  const selectedBranches = [b1, b2].filter(Boolean);
  const filtered = available.filter(p => {
    if (p.branches.includes('All')) return true;
    return selectedBranches.some(b => p.branches.includes(b));
  });

  return filtered;
}

// Draw Wheel Function - Slices show exact unassigned problem IDs (e.g. PS-2, PS-3, PS-4, PS-5, PS-6)
function drawWheel() {
  if (!ctx) return;
  const size = 500;
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 15;

  ctx.clearRect(0, 0, size, size);

  const problems = getFilteredProblems();
  appState.currentFilteredProblems = problems;

  const numSlices = problems.length;

  if (numSlices === 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No Problems Available', centerX, centerY - 10);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText('Clear Log in Admin Panel to reset', centerX, centerY + 12);
    ctx.restore();
    return;
  }

  const sliceAngle = (2 * Math.PI) / numSlices;
  
  const sliceColors = [
    '#2563eb', '#10b981', '#6366f1', '#f59e0b', 
    '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444',
    '#059669', '#d97706', '#4f46e5', '#7c3aed'
  ];

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(currentAngle);

  for (let i = 0; i < numSlices; i++) {
    const startA = i * sliceAngle;
    const endA = (i + 1) * sliceAngle;
    const item = problems[i];

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, startA, endA);
    ctx.closePath();
    
    ctx.fillStyle = sliceColors[i % sliceColors.length];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    ctx.save();
    ctx.rotate(startA + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';

    let fontSize = 16;
    if (numSlices > 12) fontSize = 14;
    if (numSlices > 20) fontSize = 12;

    ctx.font = `bold ${fontSize}px "Outfit", sans-serif`;

    // Render EXACT problem ID (e.g. PS-2, PS-3, PS-4, PS-5, PS-6...) so won IDs vanish!
    const sliceLabel = item.id;
    ctx.fillText(sliceLabel, radius - 25, fontSize / 3.2);
    ctx.restore();
  }

  ctx.restore();

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#4f46e5';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(centerX, centerY, 44, 0, 2 * Math.PI);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
}

// STRICT DUPLICATE SPIN CHECKING
function isTeamOrStudentAlreadySpun(teamName, s1Name, s2Name) {
  const normTeam = teamName.toLowerCase().replace(/\s+/g, '');
  const normS1 = s1Name.toLowerCase().replace(/\s+/g, '');
  const normS2 = s2Name.toLowerCase().replace(/\s+/g, '');

  return appState.assignedTeams.some(rec => {
    const tName = rec.team.teamName.toLowerCase().replace(/\s+/g, '');
    const tS1 = rec.team.student1.name.toLowerCase().replace(/\s+/g, '');
    const tS2 = rec.team.student2.name.toLowerCase().replace(/\s+/g, '');

    if (tName === normTeam) return true;
    if (tS1 === normS1 || tS1 === normS2) return true;
    if (tS2 === normS1 || tS2 === normS2) return true;
    return false;
  });
}

// Spin Animation
let lastPassedSliceIndex = -1;

function spinWheel() {
  if (appState.isSpinning) return;

  const teamName = document.getElementById('teamName')?.value.trim();
  const s1Name = document.getElementById('s1Name')?.value.trim();
  const s1Branch = document.getElementById('s1Branch')?.value;
  const s2Name = document.getElementById('s2Name')?.value.trim();
  const s2Branch = document.getElementById('s2Branch')?.value;

  if (!teamName || !s1Name || !s1Branch || !s2Name || !s2Branch) {
    showToast('⚠️ Please enter Team Name and Student details first!');
    return;
  }

  // STRICT REQUIREMENT 2: Prevent any team or student from spinning multiple times!
  if (isTeamOrStudentAlreadySpun(teamName, s1Name, s2Name)) {
    const msg = `⛔ SPIN BLOCKED: Team "${teamName}" or student has ALREADY spun and received a problem statement! A team cannot spin twice until admin clears the log.`;
    showToast(msg);
    alert(msg);
    return;
  }

  const problems = getFilteredProblems();
  if (problems.length === 0) {
    showToast('❌ No available unassigned problem statements for this branch!');
    return;
  }

  appState.currentTeam = {
    teamName,
    student1: { name: s1Name, branch: s1Branch },
    student2: { name: s2Name, branch: s2Branch }
  };

  appState.isSpinning = true;
  document.getElementById('spinBtn').disabled = true;

  spinVelocity = Math.random() * 0.2 + 0.85;
  animateSpin();
}

function animateSpin() {
  if (spinVelocity > 0.002) {
    currentAngle += spinVelocity;
    spinVelocity *= spinDeceleration;

    const numSlices = appState.currentFilteredProblems.length;
    if (numSlices > 0) {
      const sliceAngle = (2 * Math.PI) / numSlices;
      const normalizedAngle = (2 * Math.PI - (currentAngle % (2 * Math.PI))) % (2 * Math.PI);
      const pointerAngle = (normalizedAngle + (3 * Math.PI) / 2) % (2 * Math.PI);
      const currentSlice = Math.floor(pointerAngle / sliceAngle);

      if (currentSlice !== lastPassedSliceIndex) {
        lastPassedSliceIndex = currentSlice;
        playTickSound();
      }
    }

    drawWheel();
    animationFrameId = requestAnimationFrame(animateSpin);
  } else {
    appState.isSpinning = false;
    document.getElementById('spinBtn').disabled = false;
    cancelAnimationFrame(animationFrameId);

    determineWinner();
  }
}

function determineWinner() {
  const problems = appState.currentFilteredProblems;
  const numSlices = problems.length;
  if (numSlices === 0) return;

  const sliceAngle = (2 * Math.PI) / numSlices;
  const normalizedAngle = (2 * Math.PI - (currentAngle % (2 * Math.PI))) % (2 * Math.PI);
  const pointerAngle = (normalizedAngle + (3 * Math.PI) / 2) % (2 * Math.PI);
  const winIndex = Math.floor(pointerAngle / sliceAngle) % numSlices;

  const wonProblem = problems[winIndex];

  const assignmentRecord = {
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    team: appState.currentTeam,
    problem: {
      ...wonProblem,
      displayId: wonProblem.id
    }
  };

  // Add assignment to record log
  appState.assignedTeams.unshift(assignmentRecord);

  // STRICT REQUIREMENT 1: REMOVE WON PROBLEM PERMANENTLY FROM appState.problems POOL
  appState.problems = appState.problems.filter(p => p.id !== wonProblem.id);
  
  saveProblems();
  saveAssignments();

  playWinSound();
  triggerConfetti();
  showResultModal(assignmentRecord);
  updateUI();
}

function triggerConfetti() {
  const canvasConf = document.getElementById('confettiCanvas');
  if (!canvasConf) return;
  const cctx = canvasConf.getContext('2d');
  canvasConf.width = window.innerWidth;
  canvasConf.height = window.innerHeight;

  const particles = [];
  const colors = ['#4f46e5', '#16a34a', '#0284c7', '#d97706', '#dc2626', '#db2777'];

  for (let i = 0; i < 110; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.8) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 100
    });
  }

  function drawConfetti() {
    cctx.clearRect(0, 0, canvasConf.width, canvasConf.height);
    let alive = false;
    particles.forEach(p => {
      if (p.life > 0) {
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.4;
        p.life -= 1.5;
        cctx.fillStyle = p.color;
        cctx.fillRect(p.x, p.y, p.size, p.size);
      }
    });
    if (alive) requestAnimationFrame(drawConfetti);
    else cctx.clearRect(0, 0, canvasConf.width, canvasConf.height);
  }
  drawConfetti();
}

function showResultModal(record) {
  const modal = document.getElementById('victoryModal');
  if (!modal) return;

  document.getElementById('resTeamName').textContent = record.team.teamName;
  document.getElementById('resS1').textContent = `${record.team.student1.name} (${BRANCHES[record.team.student1.branch]?.code || record.team.student1.branch})`;
  document.getElementById('resS2').textContent = `${record.team.student2.name} (${BRANCHES[record.team.student2.branch]?.code || record.team.student2.branch})`;
  
  document.getElementById('resPsId').textContent = record.problem.displayId || record.problem.id;
  document.getElementById('resPsTitle').textContent = record.problem.title;
  document.getElementById('resPsDesc').textContent = record.problem.description;

  const bContainer = document.getElementById('resPsBranches');
  bContainer.innerHTML = record.problem.branches.map(b => 
    `<span class="tag" style="background:${BRANCHES[b]?.color || '#4f46e5'}">${BRANCHES[b]?.code || b}</span>`
  ).join(' ');

  modal.classList.add('active');
}

function closeResultModal() {
  document.getElementById('victoryModal')?.classList.remove('active');
}

function updateUI() {
  drawWheel();

  const totalPs = appState.problems.length + appState.assignedTeams.length;
  const availPs = appState.problems.length;

  document.getElementById('totalCountBadge').textContent = totalPs;
  document.getElementById('availCountBadge').textContent = Math.max(0, availPs);

  const b1 = document.getElementById('s1Branch')?.value;
  const b2 = document.getElementById('s2Branch')?.value;
  const banner = document.getElementById('branchBanner');
  
  const numAvailable = appState.currentFilteredProblems.length;

  if (b1 || b2) {
    const tags = [b1, b2].filter(Boolean).map(b => 
      `<span class="tag" style="background:${BRANCHES[b]?.color}">${BRANCHES[b]?.code}</span>`
    ).join(' + ');
    banner.innerHTML = `Loaded <strong>${numAvailable} unassigned problem(s)</strong> for: <div class="tag-group">${tags}</div>`;
  } else {
    banner.innerHTML = `<span>Wheel loaded with <strong>${numAvailable} unassigned problem(s)</strong></span>`;
  }

  renderAssignedTable();
}

function renderAssignedTable() {
  const tbody = document.getElementById('assignedTeamsTbody');
  if (!tbody) return;

  if (appState.assignedTeams.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No teams assigned yet. Enter team details & spin!</td></tr>`;
    return;
  }

  tbody.innerHTML = appState.assignedTeams.map((rec, index) => {
    const psLabel = rec.problem.displayId || rec.problem.id;
    return `
      <tr>
        <td><strong>${rec.team.teamName}</strong></td>
        <td>
          <div>${rec.team.student1.name} <span class="branch-badge" style="background:${BRANCHES[rec.team.student1.branch]?.color || '#4f46e5'}">${rec.team.student1.branch}</span></div>
          <div>${rec.team.student2.name} <span class="branch-badge" style="background:${BRANCHES[rec.team.student2.branch]?.color || '#4f46e5'}">${rec.team.student2.branch}</span></div>
        </td>
        <td><span class="code-badge">${psLabel}</span></td>
        <td>${rec.problem.title}</td>
        <td style="font-size:0.8rem; color:var(--text-dim);">${rec.timestamp}</td>
        <td style="text-align:center;">
          <button class="btn btn-danger-sm" onclick="deleteAssignment(${index})" title="Remove Team Assignment">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function setupEventListeners() {
  document.getElementById('spinBtn')?.addEventListener('click', spinWheel);
  
  document.getElementById('s1Branch')?.addEventListener('change', updateUI);
  document.getElementById('s2Branch')?.addEventListener('change', updateUI);

  document.getElementById('openAdminBtn')?.addEventListener('click', openAdminModal);
  document.getElementById('closeAdminBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('closeVictoryBtn')?.addEventListener('click', closeResultModal);

  document.getElementById('addProblemForm')?.addEventListener('submit', handleAddProblem);
  document.getElementById('exportCsvBtn')?.addEventListener('click', exportAssignedCSV);
  
  // Admin & Table Reset/Clear Handlers
  document.getElementById('resetAllBtn')?.addEventListener('click', resetAllData);
  document.getElementById('deleteAllProblemsBtn')?.addEventListener('click', deleteAllProblems);
  document.getElementById('clearAssignmentsModalBtn')?.addEventListener('click', clearAssignments);
  document.getElementById('clearLogDirectBtn')?.addEventListener('click', clearAssignments);

  document.getElementById('printCardBtn')?.addEventListener('click', () => {
    window.print();
  });
}

function openAdminModal() {
  renderAdminProblemsList();
  document.getElementById('adminModal')?.classList.add('active');
}

function closeAdminModal() {
  document.getElementById('adminModal')?.classList.remove('active');
}

function renderAdminProblemsList() {
  const container = document.getElementById('adminProblemsList');
  if (!container) return;

  if (appState.problems.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding:1.5rem;">No unassigned problem statements in pool. Restore defaults or add new ones above!</div>`;
    return;
  }

  container.innerHTML = appState.problems.map((p) => {
    const psLabel = p.id;
    const branchBadges = p.branches.map(b => 
      `<span class="tag" style="background:${BRANCHES[b]?.color || '#4f46e5'}; font-size:0.65rem; padding:0.1rem 0.35rem; margin-right:0.2rem;">${b}</span>`
    ).join('');

    return `
      <div class="admin-item">
        <div style="flex:1;">
          <div><span class="code-badge">${psLabel}</span> <strong>${p.title}</strong></div>
          <div style="font-size:0.75rem; color:var(--text-dim); margin-top:0.3rem; display:flex; align-items:center; gap:0.4rem;">
            <span>Branches:</span> ${branchBadges}
          </div>
        </div>
        <button class="btn btn-danger-sm" onclick="deleteProblem('${p.id}')" title="Delete Problem">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');
}

function handleAddProblem(e) {
  e.preventDefault();

  const title = document.getElementById('newPsTitle').value.trim();
  const description = document.getElementById('newPsDesc').value.trim();

  const checkboxes = document.querySelectorAll('.branch-checkbox:checked');
  const branches = Array.from(checkboxes).map(cb => cb.value);

  if (!title || branches.length === 0) {
    showToast('⚠️ Please enter Title and select at least 1 branch!');
    return;
  }

  const nextNumber = appState.problems.length + appState.assignedTeams.length + 1;
  const newId = `PS-${nextNumber}`;

  const newProblem = {
    id: newId,
    title: title,
    description: description || 'No detailed description provided.',
    branches: branches
  };

  appState.problems.push(newProblem);
  saveProblems();

  showToast(`✅ ${newId} Added to Spinner Pool!`);
  document.getElementById('addProblemForm').reset();
  renderAdminProblemsList();
  updateUI();
}

window.deleteProblem = function(targetId) {
  if (confirm(`Delete this problem statement?`)) {
    appState.problems = appState.problems.filter(p => p.id !== targetId);
    saveProblems();
    renderAdminProblemsList();
    updateUI();
    showToast('🗑️ Problem statement deleted.');
  }
};

function deleteAllProblems() {
  if (confirm('⚠️ Are you sure you want to delete ALL problem statements from the pool?')) {
    appState.problems = [];
    saveProblems();
    renderAdminProblemsList();
    updateUI();
    showToast('🗑️ All problem statements deleted from pool.');
  }
}

// Clear Assigned Teams Log History & Restore unassigned problems
function clearAssignments() {
  if (confirm('⚠️ Are you sure you want to clear all assigned teams records and restore all problems to the wheel?')) {
    // Re-insert claimed problems back into appState.problems
    appState.assignedTeams.forEach(rec => {
      if (rec.problem && !appState.problems.some(p => p.id === rec.problem.id)) {
        appState.problems.push(rec.problem);
      }
    });
    // Sort by numerical ID
    appState.problems.sort((a, b) => {
      const numA = parseInt(a.id.replace(/\D/g, '')) || 0;
      const numB = parseInt(b.id.replace(/\D/g, '')) || 0;
      return numA - numB;
    });

    appState.assignedTeams = [];
    saveProblems();
    saveAssignments();
    updateUI();
    showToast('🗑️ Log cleared! All problem statements restored to wheel.');
  }
}

window.deleteAssignment = function(index) {
  if (confirm('Remove this team assignment record?')) {
    const deletedRec = appState.assignedTeams.splice(index, 1)[0];
    if (deletedRec && deletedRec.problem) {
      if (!appState.problems.some(p => p.id === deletedRec.problem.id)) {
        appState.problems.push(deletedRec.problem);
        appState.problems.sort((a, b) => {
          const numA = parseInt(a.id.replace(/\D/g, '')) || 0;
          const numB = parseInt(b.id.replace(/\D/g, '')) || 0;
          return numA - numB;
        });
      }
    }
    saveProblems();
    saveAssignments();
    updateUI();
    showToast('🗑️ Team assignment removed & problem restored to wheel.');
  }
};

function exportAssignedCSV() {
  if (appState.assignedTeams.length === 0) {
    showToast('⚠️ No records to export.');
    return;
  }

  let csvContent = 'data:text/csv;charset=utf-8,Team Name,Student 1,S1 Branch,Student 2,S2 Branch,Problem ID,Problem Title,Time\n';

  appState.assignedTeams.forEach(rec => {
    const psLabel = rec.problem.displayId || rec.problem.id;
    const row = [
      `"${rec.team.teamName}"`,
      `"${rec.team.student1.name}"`,
      `"${rec.team.student1.branch}"`,
      `"${rec.team.student2.name}"`,
      `"${rec.team.student2.branch}"`,
      `"${psLabel}"`,
      `"${rec.problem.title}"`,
      `"${rec.timestamp}"`
    ].join(',');
    csvContent += row + '\n';
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `hackathon_teams_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function resetAllData() {
  if (confirm('Restore default problem statements and reset allocations?')) {
    localStorage.removeItem('hackathon_problems_pool_v9');
    localStorage.removeItem('hackathon_assigned_teams_v9');
    appState.problems = [...DEFAULT_PROBLEMS];
    appState.assignedTeams = [];
    saveProblems();
    saveAssignments();
    updateUI();
    showToast('🔄 Restored default problem pool.');
  }
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
