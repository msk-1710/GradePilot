/* ================================
   STEP 0: SUBJECT DATA
================================ */

const subjectSets = {
    A: {
      theory: [
        { name: "Engineering Mathematics", credits: 3 },
        { name: "Engineering Physics", credits: 3 },
        { name: "Engineering Chemistry", credits: 3 },
        { name: "Basic Electrical Engineering", credits: 3 },
        { name: "Engineering Mechanics", credits: 4 },
        { name: "Professional Communication", credits: 3 }
      ],
      labs: [
        { name: "Engineering Chemistry Lab", credits: 1 },
        { name: "Workshop Practice", credits: 1 },
        { name: "Basic Electrical Engineering Lab", credits: 1 }
      ]
    },
  
    B: {
      theory: [
        { name: "Engineering Mathematics", credits: 3 },
        { name: "Engineering Physics", credits: 3 },
        { name: "Engineering Chemistry", credits: 3 },
        { name: "Basic Electronics", credits: 3 },
        { name: "Disaster Management", credits: 2 },
        { name: "Introduction to Programming", credits: 3 }
      ],
      labs: [
        { name: "Engineering Physics Lab", credits: 1 },
        { name: "Engineering Graphics", credits: 2 },
        { name: "Computer Programming Lab", credits: 1 },
        { name: "Basic Electronics Lab", credits: 1 }
      ]
    }
  };
  
  /* ================================
     STEP 1: HELPERS
  ================================ */
  
  function gradePointFromMarks(marks) {
    if (marks >= 91) return 10;
    if (marks >= 81) return 9;
    if (marks >= 71) return 8;
    if (marks >= 61) return 7;
    if (marks >= 51) return 6;
    if (marks >= 41) return 4;
    return 0;
  }

  function gradePointFromAverage(avg) {
    if (avg >= 91) return 10;
    if (avg >= 81) return 9;
    if (avg >= 71) return 8;
    if (avg >= 61) return 7;
    if (avg >= 51) return 6;
    if (avg >= 41) return 4;
    return 0;
  }

  function toggleLabEstimate(id) {
    const mode = document.getElementById(`lab-mode-${id}`).value;
  
    document.getElementById(`lab-direct-${id}`).classList.add("hidden");
    document.getElementById(`lab-estimate-${id}`).classList.add("hidden");
  
    if (mode === "direct") {
      document.getElementById(`lab-direct-${id}`).classList.remove("hidden");
    } 
    else if (mode === "estimate") {
      document.getElementById(`lab-estimate-${id}`).classList.remove("hidden");
    }
  }
  
  
  function gradeLetterFromMarks(marks) {
    if (marks >= 91) return "EX";
    if (marks >= 81) return "A";
    if (marks >= 71) return "B";
    if (marks >= 61) return "C";
    if (marks >= 51) return "D";
    if (marks >= 41) return "P";
    return "F";
  }
  
  function updateTheoryPreview(i) {
    const mid = +document.getElementById(`mid-${i}`).value || 0;
    const internals = +document.getElementById(`int-${i}`).value || 0;
    const end = +document.getElementById(`end-${i}`).value || 0;
  
    const total = mid + internals + end;
    const grade = gradeLetterFromMarks(total);
  
    document.getElementById(`theory-preview-${i}`).innerText =
      `Total: ${total}/100 → Grade: ${grade}`;
  }

  function updateManualTheoryPreview(i) {
    const mid = +document.getElementById(`t-mid-${i}`).value || 0;
    const internals = +document.getElementById(`t-int-${i}`).value || 0;
    const end = +document.getElementById(`t-end-${i}`).value || 0;
  
    const total = mid + internals + end;
    const grade = gradeLetterFromMarks(total);
  
    document.getElementById(`manual-preview-${i}`).innerText =
      `Total: ${total}/100 → Grade: ${grade}`;
  }
  
  function updateLabPreview(id) {
    const att  = +document.getElementById(`att-${id}`)?.value || 0;
    const copy = +document.getElementById(`copy-${id}`)?.value || 0;
    const viva = +document.getElementById(`viva-${id}`)?.value || 0;
    const prac = +document.getElementById(`prac-${id}`)?.value || 0;
  
    const avg = Math.round((att + copy + viva + prac) / 4);
    const grade = gradeLetterFromMarks(avg);
  
    const preview = document.getElementById(`lab-preview-${id}`);
    if (preview) {
      preview.innerText = `Average: ${avg}/100 → Grade: ${grade}`;
    }
  }
  
  function createGradeTable() {
    return `
      <div class="card">
        <h3>📋 Grade Breakdown</h3>
        <div style="overflow-x:auto;">
          <table class="grade-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Credits</th>
                <th>Marks / Grade</th>
                <th>Grade Point</th>
                <th>Weighted</th>
              </tr>
            </thead>
            <tbody id="grade-body"></tbody>
          </table>
        </div>
      </div>
    `;
  }

  function addGradeRow(name, credits, display, gp) {
    const tbody = document.getElementById("grade-body");
    const weighted = credits * gp;
  
    let rowClass = "";
  
    //  FAIL detection
    if (gp === 0) {
      rowClass = "grade-f";
      hasFail = true;
    }
  
    //  EX detection
    if (gp === 10) {
      rowClass = "grade-ex";
  
      //  Track highest credit EX
      if (credits > highestExCredits) {
        highestExCredits = credits;
        highestExRow = name;
      }
    }
  
    tbody.innerHTML += `
      <tr class="${rowClass}" data-subject="${name}">
        <td>${name}</td>
        <td>${credits}</td>
        <td>${display}</td>
        <td>${gp}</td>
        <td>${weighted}</td>
      </tr>
    `;
  }

  function toggleAbout() {
    const box = document.getElementById("aboutGradePilot");
    box.classList.toggle("hidden");
  }
  
  
    
let hasFail = false;
let highestExCredits = 0;
let highestExRow = null;
let manualTheoryCount = 0;
let manualLabCount = 0;

  
  /* ================================
     STEP 2: DOM REFERENCES
  ================================ */
  
  const modeCards = document.querySelectorAll(".mode-card");
  const content = document.getElementById("content");
  const btn = document.getElementById("calculateBtn");
  const result = document.getElementById("result");
  
  let currentMode = "";

  /* ================================
   DARK MODE
================================ */

const themeBtn = document.getElementById("themeToggle");

// Load saved theme on refresh
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerText = "☀️ Light";
}

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeBtn.innerText = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("theme", isDark ? "dark" : "light");
};

  
  /* ================================
     STEP 3: MODE SELECTION
  ================================ */
  
  modeCards.forEach(card => {
    card.onclick = () => {
      modeCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      currentMode = card.dataset.mode;
      loadUI();
    };
  });
  
  /* ================================
     STEP 4: UI LOADERS
  ================================ */
  
  function loadUI() {
    content.innerHTML = "";
    result.classList.add("hidden");
    btn.classList.remove("hidden");
    btn.disabled = false;
  
    if (currentMode === "sgpa") loadSGPA();
    if (currentMode === "cgpa") loadCGPA();
    if (currentMode === "target") loadTarget();
  }
  
  /* ---------- SGPA ---------- */
  
  function loadSGPA() {
    content.innerHTML = `
      <div class="card">
        <label>College</label>
        <select id="college">
          <option value="">Select College</option>
          <option value="nit">NIT Agartala</option>
          <option value="other">Other College</option>
        </select>
  
        <label>Semester (1–8)</label>
        <input type="number" id="semester" min="1" max="8">
      </div>
      <div id="sgpa-extra"></div>
    `;
  
    document.getElementById("semester").addEventListener("change", handleSemester);
    btn.disabled = true;
  }
  
  
  function handleSemester() {
    const sem = +document.getElementById("semester").value;
    const college = document.getElementById("college").value;
    const extra = document.getElementById("sgpa-extra");
  
    extra.innerHTML = "";
  
    if (!college) {
      alert("Please select your college first.");
      return;
    }
  
    //  NIT Agartala + Sem 1/2 → Auto subjects
    if (college === "nit" && (sem === 1 || sem === 2)) {
      extra.innerHTML = `
        <div class="card">
          <label>Group</label>
          <select id="group">
            <option value="">Select Group</option>
            <option value="1">Group 1</option>
            <option value="2">Group 2</option>
          </select>
        </div>
        <div id="subjects"></div>
      `;
      document.getElementById("group").addEventListener("change", loadSubjects);
    }
  
    //  Other colleges OR Sem ≥3 → Manual entry
    else {
      extra.innerHTML = `
        <div class="card">
          <label>Number of Theory Subjects</label>
          <input type="number" id="theoryCount">
  
          <label>Number of Labs</label>
          <input type="number" id="labCount">
  
          <button class="btn" onclick="loadManualSubjects()">Load Subjects</button>
        </div>
  
        <div id="manual-subjects"></div>
      `;
    }
  }
  
  
  function loadSubjects() {
    const sem = +document.getElementById("semester").value;
    const group = +document.getElementById("group").value;
    const box = document.getElementById("subjects");
  
    const set =
      sem === 1
        ? (group === 1 ? subjectSets.A : subjectSets.B)
        : (group === 1 ? subjectSets.B : subjectSets.A);
  
        let html = `<div class="card">
        <h3>Theory Subjects</h3>
      
        <p class="tip">
          Enter expected marks honestly.
        </p>
      
        <p class="tip">
          Tip: With good attendance and attending all class tests & assignments,
          internals are usually 27+.
        </p>`;
      
  
    /* ===== THEORY SUBJECTS WITH GRADE PREVIEW ===== */
    set.theory.forEach((s, i) => {
      html += `
        <div class="subject">
          <div class="subject-title">${s.name} (${s.credits} credits)</div>
  
          <input type="number" placeholder="Mid (20)"
                 id="mid-${i}" oninput="updateTheoryPreview(${i})">
  
          <input type="number" placeholder="Internals (30)"
                 id="int-${i}" oninput="updateTheoryPreview(${i})">
  
          <input type="number" placeholder="End Term (50)"
                 id="end-${i}" oninput="updateTheoryPreview(${i})">
  
          <div class="tip" id="theory-preview-${i}">
            Grade preview: —
          </div>
        </div>
      `;
    });
  
    html += `</div><div class="card">
      <h3>Labs</h3>
      <p class="tip">If unsure about grade, you can estimate based on performance</p>`;
  
    /* ===== LABS (UNCHANGED) ===== */
    set.labs.forEach((l, i) => {
        const id = `g-${i}`;
      html += `
        <div class="subject">
  <div class="subject-title">${l.name} (${l.credits} credits)</div>

  <select id="lab-mode-${id}" onchange="toggleLabEstimate('${id}')">
    <option value="">Select option</option>
    <option value="direct">I know my expected grade</option>
    <option value="estimate">Not sure, estimate my grade</option>
  </select>

  <div id="lab-direct-${id}" class="hidden">
    <select id="lab-grade-${id}">
      <option value="">Expected Grade</option>
      <option value="10">EX</option>
      <option value="9">A</option>
      <option value="8">B</option>
      <option value="7">C</option>
      <option value="6">D</option>
      <option value="4">P</option>
      <option value="0">F</option>
    </select>
  </div>

  <div id="lab-estimate-${id}" class="hidden">
    <input id="att-${id}"  placeholder="Attendance 0-100" oninput="updateLabPreview('${id}')">
    <input id="copy-${id}" placeholder="Lab Record 0-100" oninput="updateLabPreview('${id}')">
    <input id="viva-${id}" placeholder="Viva 0-100" oninput="updateLabPreview('${id}')">
    <input id="prac-${id}" placeholder="Practical 0-100" oninput="updateLabPreview('${id}')">

    <div class="tip" id="lab-preview-${id}">Estimated grade: —</div>
  </div>
</div>


      `;
    });
  
    html += `</div>`;
    box.innerHTML = html;
    btn.disabled = false;
  }
  

  function loadManualSubjects() {
    manualTheoryCount = +document.getElementById("theoryCount").value;
manualLabCount = +document.getElementById("labCount").value;

const t = manualTheoryCount;
const l = manualLabCount;

const manualBox = document.getElementById("manual-subjects");
  
    if (t <= 0 && l <= 0) return;
  
    let html = `<div class="card">
  <h3>Theory Subjects</h3>

  <p class="tip">
    Enter expected marks honestly.
  </p>

  <p class="tip">
    Tip: With good attendance and attending all class tests & assignments,
    internals are usually 27+.
  </p>`;

  
    /* ===== MANUAL THEORY WITH GRADE PREVIEW ===== */
    for (let i = 0; i < t; i++) {
      html += `
        <div class="subject">
          <div class="subject-title">Theory Subject ${i + 1}</div>
  
          <input type="number" placeholder="Credits" id="t-cred-${i}">
  
          <input type="number" placeholder="Mid (20)"
                 id="t-mid-${i}" oninput="updateManualTheoryPreview(${i})">
  
          <input type="number" placeholder="Internals (30)"
                 id="t-int-${i}" oninput="updateManualTheoryPreview(${i})">
  
          <input type="number" placeholder="End Term (50)"
                 id="t-end-${i}" oninput="updateManualTheoryPreview(${i})">
  
          <div class="tip" id="manual-preview-${i}">
            Grade preview: —
          </div>
        </div>
      `;
    }
  
    html += `</div><div class="card">
      <h3>Labs</h3>
      <p class="tip">You can estimate grade if unsure</p>`;
  
    /* ===== MANUAL LABS (UNCHANGED) ===== */
    for (let i = 0; i < l; i++) {
        const id = `m-${i}`;
      html += `
      <div class="subject">
  <div class="subject-title">Lab ${i + 1}</div>

  <input type="number" placeholder="Credits" id="l-cred-${id}">

  <select id="lab-mode-${id}" onchange="toggleLabEstimate('${id}')">
    <option value="">Select option</option>
    <option value="direct">I know my expected grade</option>
    <option value="estimate">Not sure, estimate my grade</option>
  </select>

  <div id="lab-direct-${id}" class="hidden">
    <select id="lab-grade-${id}">
      <option value="">Expected Grade</option>
      <option value="10">EX</option>
      <option value="9">A</option>
      <option value="8">B</option>
      <option value="7">C</option>
      <option value="6">D</option>
      <option value="4">P</option>
      <option value="0">F</option>
    </select>
  </div>

  <div id="lab-estimate-${id}" class="hidden">
    <input id="att-${id}"  placeholder="Attendance 0-100" oninput="updateLabPreview('${id}')">
    <input id="copy-${id}" placeholder="Lab Record 0-100" oninput="updateLabPreview('${id}')">
    <input id="viva-${id}" placeholder="Viva 0-100" oninput="updateLabPreview('${id}')">
    <input id="prac-${id}" placeholder="Practical 0-100" oninput="updateLabPreview('${id}')">

    <div class="tip" id="lab-preview-${id}">Estimated grade: —</div>
  </div>
</div>
      `;
    }
  
    html += `</div>`;
    manualBox.innerHTML = html;
    //  LOCK COUNTS AFTER LOADING SUBJECTS
document.getElementById("theoryCount").disabled = true;
document.getElementById("labCount").disabled = true;
btn.disabled = false;
  }
  
  
  
  /* ---------- CGPA ---------- */
  
  function loadCGPA() {
    content.innerHTML = `
      <div class="card">
        <label>Previous CGPA (till last semester)</label>
        <input type="number" step="0.01" id="oldCG">
  
        <label>Semesters counted in that CGPA</label>
        <input type="number" id="oldSems">
  
        <label>New SGPA (current semester)</label>
        <input type="number" step="0.01" id="newSG">
      </div>
    `;
  }
  
  
  /* ---------- TARGET ---------- */
  
  function loadTarget() {
    content.innerHTML = `
      <div class="card">
        <label>Current CGPA</label>
        <input type="number" step="0.01" id="curr">
        <label>Semesters Completed</label>
        <input type="number" id="done">
        <label>Target CGPA</label>
        <input type="number" step="0.01" id="target">
        <label>Target Semester </label>
        <input type="number" id="targetSem">
      </div>
    `;
  }
  
  /* ================================
     STEP 5: CALCULATIONS
  ================================ */
  
  btn.onclick = () => {
    if (currentMode === "sgpa") calculateSGPA();
    if (currentMode === "cgpa") calculateCGPA();
    if (currentMode === "target") calculateTarget();
  };

  document.getElementById("resetBtn").onclick = resetSemester;
  
  function calculateSGPA() {
    const sem = +document.getElementById("semester").value;
    const college = document.getElementById("college").value;
    let totalCredits = 0;
    let weighted = 0;
    hasFail = false;
    highestExCredits = 0;
    highestExRow = null;
    result.innerHTML = createGradeTable();
  
    if (college === "nit" && (sem === 1 || sem === 2)) {
        const groupVal = document.getElementById("group").value;
      
        if (groupVal === "") {
          alert("Please select your group.");
          return;
        }
      
        const group = +groupVal;
      
      const set =
        sem === 1
          ? (group === 1 ? subjectSets.A : subjectSets.B)
          : (group === 1 ? subjectSets.B : subjectSets.A);
  
          // =====================
// THEORY VALIDATION PASS
// =====================
for (let i = 0; i < set.theory.length; i++) {
    const midVal = document.getElementById(`mid-${i}`).value;
    const intVal = document.getElementById(`int-${i}`).value;
    const endVal = document.getElementById(`end-${i}`).value;
  
    if (midVal === "" || intVal === "" || endVal === "") {
      alert("Please enter all theory subject marks before calculating SGPA.");
      return;
    }
  
    const mid = Number(midVal);
    const internals = Number(intVal);
    const end = Number(endVal);
  
    if (
      mid < 0 || mid > 20 ||
      internals < 0 || internals > 30 ||
      end < 0 || end > 50
    ) {
      alert("Invalid marks detected. Please check theory subject entries.");
      return;
    }
  }
  
  // =====================
  // THEORY CALCULATION PASS
  // =====================
  set.theory.forEach((s, i) => {
    const mid = Number(document.getElementById(`mid-${i}`).value);
    const internals = Number(document.getElementById(`int-${i}`).value);
    const end = Number(document.getElementById(`end-${i}`).value);
  
    const total = mid + internals + end;
    const gp = gradePointFromMarks(total);
  
    totalCredits += s.credits;
    weighted += s.credits * gp;
  
    addGradeRow(
      s.name,
      s.credits,
      `${total}/100 (${gradeLetterFromMarks(total)})`,
      gp
    );
  });
  
          
  
      let invalidLab = false;

set.labs.forEach((l, i) => {
    const id = `g-${i}`;
  const mode = document.getElementById(`lab-mode-${id}`).value;
  if (!mode) invalidLab = true;
});

if (invalidLab) {
  alert("Please select grade option for all labs.");
  return;  
}

set.labs.forEach((l, i) => {
    const id = `g-${i}`;
    const mode = document.getElementById(`lab-mode-${id}`).value;
    let gp = 0;
    let avg = 0;
    if (mode === "direct") {
      gp = +document.getElementById(`lab-grade-${id}`).value;
    } 
    else if (mode === "estimate") {
      const att  = +document.getElementById(`att-${id}`).value;
      const copy = +document.getElementById(`copy-${id}`).value;
      const viva = +document.getElementById(`viva-${id}`).value;
      const prac = +document.getElementById(`prac-${id}`).value;
  
      avg = (att + copy + viva + prac) / 4;
      gp = gradePointFromAverage(avg);
    }
  
    totalCredits += l.credits;
    weighted += l.credits * gp;

    addGradeRow(
        l.name,
        l.credits,
        mode === "direct"
          ? document.getElementById(`lab-grade-${id}`).selectedOptions[0].text
          : `${Math.round(avg)}/100 (${gradeLetterFromMarks(avg)})`,
        gp
      ); 
  });

}
    else {
        const t = manualTheoryCount;
        const l = manualLabCount;

        /* =====================
           THEORY CALCULATION
        ===================== */
        for (let i = 0; i < t; i++) {

            const credits = +document.getElementById(`t-cred-${i}`).value;
          
            if (!credits || credits <= 0) {
              alert(`Please enter valid credits for Theory Subject ${i + 1}`);
              return;
            }
          
            const midVal = document.getElementById(`t-mid-${i}`).value;
            const intVal = document.getElementById(`t-int-${i}`).value;
            const endVal = document.getElementById(`t-end-${i}`).value;
          
            if (midVal === "" || intVal === "" || endVal === "") {
              alert(`Please fill all marks for Theory Subject ${i + 1}`);
              return;
            }
          
            const mid = Number(midVal);
            const internals = Number(intVal);
            const end = Number(endVal);
          
            if (
              mid < 0 || mid > 20 ||
              internals < 0 || internals > 30 ||
              end < 0 || end > 50
            ) {
              alert(`Invalid marks entered for Theory Subject ${i + 1}`);
              return;
            }
          
            const total = mid + internals + end;
            const gp = gradePointFromMarks(total);
          
            totalCredits += credits;
            weighted += credits * gp;
          
            addGradeRow(
              `Theory Subject ${i + 1}`,
              credits,
              `${total}/100 (${gradeLetterFromMarks(total)})`,
              gp
            );
          }
          
      
        /* =====================
           LAB VALIDATION
        ===================== */
        for (let i = 0; i < l; i++) {
          const id = `m-${i}`;
          const credits = +document.getElementById(`l-cred-${id}`).value;
          const mode = document.getElementById(`lab-mode-${id}`)?.value;
      
          if (!credits || credits <= 0) {
            alert(`Please enter valid credits for Lab ${i + 1}`);
            return;
          }
          if (!mode) {
            alert(`Please select grade option for Lab ${i + 1}`);
            return;
          }
        }
      
        /* =====================
           LAB CALCULATION
        ===================== */
        for (let i = 0; i < l; i++) {
          const id = `m-${i}`;
          const credits = +document.getElementById(`l-cred-${id}`).value;
          const mode = document.getElementById(`lab-mode-${id}`).value;
          let gp = 0;
          let avg = 0;  
          if (mode === "direct") {
            gp = +document.getElementById(`lab-grade-${id}`).value;
      
            if (isNaN(gp)) {
              alert(`Please select expected grade for Lab ${i + 1}`);
              return;
            }
          } 
          else {
            const attVal  = document.getElementById(`att-${id}`).value;
            const copyVal = document.getElementById(`copy-${id}`).value;
            const vivaVal = document.getElementById(`viva-${id}`).value;
            const pracVal = document.getElementById(`prac-${id}`).value;

      if ([attVal, copyVal, vivaVal, pracVal].some(v => v === "")) {
      alert(`Please fill all estimation fields for Lab ${i + 1}`);
      return;
       }

        const att = Number(attVal);
        const copy = Number(copyVal);
        const viva = Number(vivaVal);
        const prac = Number(pracVal);
      
            avg = (att + copy + viva + prac) / 4;
            gp = gradePointFromAverage(avg);
          }
      
          totalCredits += credits;
          weighted += credits * gp;
          addGradeRow(
            `Lab ${i + 1}`,
            credits,
            mode === "direct"
              ? document.getElementById(`lab-grade-${id}`).selectedOptions[0].text
              : `${Math.round(avg)}/100 (${gradeLetterFromMarks(avg)})`,
            gp
          );
          
        }
      }  

    if (totalCredits === 0 || isNaN(weighted)) {
        alert("Please fill all required fields correctly before calculating SGPA.");
        return;
      }
  
      const sgpa = weighted / totalCredits;
      
      //  Result status banner
if (hasFail) {
    result.innerHTML += `
      <div class="card warning-card">
        ⚠️ <strong>Warning:</strong> One or more subjects have <b>F</b> grade.
      </div>
    `;
  } else {
    result.innerHTML += `
      <div class="card success-card">
        🏆 <strong>All Clear!</strong> No failing grades this semester.
      </div>
    `;
  }
  

      result.innerHTML += `
  <div class="card">
    🎯 <strong>Your SGPA</strong>
    <span>${sgpa.toFixed(2)}</span>

    <div style="margin-top:16px">
      <label>Semesters completed before this</label>
      <input type="number" id="prevSems" placeholder="0 for 1st semester">

      <label>Previous CGPA</label>
      <input type="number" step="0.01" id="prevCG" placeholder="Skip if 1st semester">

      <button class="btn" style="margin-top:10px" onclick="calculateAutoCGPA(${sgpa})">
        Calculate CGPA
      </button>
    </div>
  </div>
`;

// if (highestExRow) {
//     const rows = document.querySelectorAll(
//       `tr[data-subject="${highestExRow}"]`
//     );
  
//     rows.forEach(row => row.classList.add("grade-ex-top"));
//   }
  
      result.classList.remove("hidden");
      
  }

  function resetSemester() {

    content.innerHTML = "";
    result.innerHTML = "";
    result.classList.add("hidden");
  
    hasFail = false;
    manualTheoryCount = 0;
    manualLabCount = 0;
 
    modeCards.forEach(c => c.classList.remove("active"));
    currentMode = "";
  
    btn.classList.add("hidden");
  }
  

  function calculateAutoCGPA(currentSGPA) {
    const prevSems = +document.getElementById("prevSems").value || 0;
    const prevCG = +document.getElementById("prevCG").value || 0;
  
    let cgpa;
  
    if (prevSems === 0) {
      cgpa = currentSGPA;
    } else {
      cgpa = (prevCG * prevSems + currentSGPA) / (prevSems + 1);
    }
  
    result.innerHTML += `
      <div style="margin-top:20px">
        📊 <strong>Your CGPA</strong>
        <span>${cgpa.toFixed(2)}</span>
      </div>
    `;
  }
  
  
  function calculateCGPA() {
    const oldCGVal = document.getElementById("oldCG").value;
    const oldSemsVal = document.getElementById("oldSems").value;
    const newSGVal = document.getElementById("newSG").value;

    if (oldCGVal === "" || oldSemsVal === "" || newSGVal === "") {
      alert("Please fill all CGPA fields before calculating.");
      return;
    }
  
    const oldCG = +oldCGVal;
    const oldSems = +oldSemsVal;
    const newSG = +newSGVal;
  
    if (oldSems < 0 || oldSems > 8 || oldCG < 0 || oldCG > 10 || newSG < 0 || newSG > 10) {
      alert("Please enter valid Semester and CGPA values.");
      return;
    }
  
    const newCGPA =
      oldSems === 0
        ? newSG
        : (oldCG * oldSems + newSG) / (oldSems + 1);
  
    result.innerHTML = `
      📊 <strong>Updated CGPA</strong>
      <span>${newCGPA.toFixed(2)}</span>
    `;
    result.classList.remove("hidden");
  }
  
  
  function calculateTarget() {
    const currVal = document.getElementById("curr").value;
  const doneVal = document.getElementById("done").value;
  const targetVal = document.getElementById("target").value;
  const targetSemVal = document.getElementById("targetSem").value;

  if (
    currVal === "" ||
    doneVal === "" ||
    targetVal === "" ||
    targetSemVal === ""
  ) {
    alert("Please fill all Target CGPA fields before calculating.");
    return;
  }

  const curr = +currVal;
  const done = +doneVal;
  const target = +targetVal;
  const targetSem = +targetSemVal;
  
    const remaining = targetSem - done;
    if (remaining <= 0) {
        alert("Target semester must be greater than completed semesters.");
        return;
      }      
    const required = (target * targetSem - curr * done) / remaining;
  
    if (required > 10) {
      result.innerHTML = `❌ Not Possible <span>> 10 SGPA needed</span>`;
    } else {
      result.innerHTML = `✅ Possible <span>${required.toFixed(2)} avg SGPA</span>`;
    }
    result.classList.remove("hidden");
  }
  

