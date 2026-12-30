// Instant Client-Side Live Search & Quick Jump Engine for AKTU Results Portal
(function() {
  const searchableIndex = [
    { title: "🔥 Top 50 Trending AKTU Guides & Exam Hub (2026-27)", category: "Hub", desc: "All 50 trending exam, result, Quantum PDF & scholarship guides", url: "/trending-aktu-guides-2026-27.html", keywords: "top 50 trending guides aktu 2026 2027 odd semester" },
    { title: "📅 AKTU Odd Semester Exam Date Sheet 2026-27", category: "Exam", desc: "Final B.Tech, MBA, MCA, B.Pharm timetable schedule", url: "/exams/aktu-exam-date-sheet-2026.html", keywords: "odd semester exam date sheet 2026 2027 timetable schedule" },
    { title: "🎫 AKTU Admit Card Download Kaise Kare", category: "Exam", desc: "Download admit card using roll number & ERP login", url: "/exams/aktu-admit-card-download-2026.html", keywords: "admit card download roll number erp aktu" },
    { title: "📍 AKTU Exam Center List 2026-27 PDF", category: "Exam", desc: "District-wise exam center codes & nodal hubs", url: "/exams/aktu-exam-center-list-2026-27.html", keywords: "exam center list pdf district nodal center code 2026 2027" },
    { title: "📝 AKTU Carry Over (Back Paper) Exam Form & Date", category: "Exam", desc: "COP registration dates, fee & ERP form guide", url: "/exams/aktu-back-paper-exam-form-2026.html", keywords: "carry over back paper exam form cop date" },
    { title: "📢 AKTU Exam Postponed Latest News Today", category: "Exam", desc: "Official schedule changes & postponement updates", url: "/exams/aktu-exam-postponed-2026.html", keywords: "exam postponed latest news today reschedule" },
    { title: "🎓 AKTU 1st Year Exam Date 2027 (Phase-II)", category: "Exam", desc: "B.Tech 1st & 2nd Sem NEP schedule and passing rules", url: "/exams/aktu-1st-year-exam-date-2027.html", keywords: "1st year exam date 2027 phase 2 first semester" },
    { title: "📄 AKTU Exam Pattern 2026-27 (70 & 100 Marks)", category: "Exam", desc: "Section A, B, C question format & marking scheme", url: "/exams/aktu-exam-pattern-2026.html", keywords: "exam pattern 70 marks 100 marks paper pattern" },
    { title: "🔬 AKTU Practical Exam Date & Viva Questions", category: "Exam", desc: "External viva schedule, lab file & project tips", url: "/exams/aktu-practical-exam-date-2026.html", keywords: "practical exam date viva questions lab" },
    { title: "✍️ AKTU Exam Mein Copy Kaise Likhe (60+/70 Strategy)", category: "Guide", desc: "32-page booklet formatting, diagrams & time split", url: "/blog/aktu-exam-copy-kaise-likhe-tips.html", keywords: "exam mein copy kaise likhe writing tips topper" },
    { title: "🎯 AKTU Passing Marks Calculator (21/70 Rule)", category: "Tool", desc: "Check 30% external & 40% aggregate passing marks", url: "/tools/aktu-passing-marks-calculator.html", keywords: "passing marks kitne chahiye 21 70 30 percent 40" },
    { title: "⚡ AKTU One View Result 2026 Direct Portal", category: "Result", desc: "Check semester marksheet by roll number", url: "/results/aktu-one-view-result-2026.html", keywords: "one view result 2026 check roll number" },
    { title: "🔍 AKTU Challenge Evaluation Stage 1 & 2 Process", category: "Result", desc: "Re-checking copy view (Rs 300) & revaluation (Rs 2500)", url: "/blog/aktu-challenge-evaluation-stage1-stage2-guide.html", keywords: "challenge evaluation form copy rechecking stage 1 2" },
    { title: "⚖️ AKTU Grace Marks Rule 2026-27 (CBCS & NEP)", category: "Rule", desc: "10-mark annual / 5-mark subject grace rules", url: "/blog/aktu-grace-marks-rule-2026.html", keywords: "grace marks rule 2026 2027 kitne number" },
    { title: "🚨 AKTU Year Back Rule 2026 & Credit Promotion", category: "Rule", desc: "Avoid year back with credit & carryover limits", url: "/blog/aktu-year-back-promotion-rules.html", keywords: "year back rule promotion credit limit" },
    { title: "🔄 AKTU PWG (Pass With Grace) Kaise Hataye", category: "Rule", desc: "Remove PWG via COP exam & Honours impact", url: "/blog/aktu-pwg-kaise-hataye-grace-rule.html", keywords: "pwg pass with grace kaise hataye remove cop" },
    { title: "🛠️ AKTU Incomplete Result Solution (--, ABS, INC)", category: "Result", desc: "Fix missing internal/practical marks & withheld status", url: "/results/aktu-incomplete-result-solution.html", keywords: "incomplete result solution abs inc -- withheld" },
    { title: "📋 AKTU COP Result Update Today", category: "Result", desc: "Carry over & back paper result status tracker", url: "/results/aktu-carry-over-result-2026.html", keywords: "cop result update today back paper" },
    { title: "📜 AKTU Degree & Marksheet Online Apply Guide", category: "Service", desc: "Apply provisional degree, final degree & DigiLocker", url: "/admissions/aktu-degree-migration-provisional-certificate-apply-online.html", keywords: "degree marksheet online apply provisional" },
    { title: "📑 AKTU Migration Certificate Online Process", category: "Service", desc: "Fee, documents & ERP download steps", url: "/results/aktu-migration-certificate-2026.html", keywords: "migration certificate online process erp" },
    { title: "🧮 AKTU CGPA to Percentage Formula & Calculator", category: "Tool", desc: "Official (CGPA - 0.75)*10 conversion & certificate", url: "/tools/aktu-cgpa-to-percentage-certificate-generator.html", keywords: "cgpa to percentage formula 0.75 calculator" },
    { title: "📚 AKTU Quantum Series PDF All Branches Download", category: "Notes", desc: "Free semester-wise Quantum PDFs for B.Tech", url: "/syllabus/aktu-quantum-pdf-2026.html", keywords: "quantum series pdf all branches free download" },
    { title: "📐 Engineering Mathematics-1 (BAS103) Imp Questions", category: "Subject", desc: "Matrices, Calculus, Differential Eqns PYQs", url: "/syllabus/subjects/subject-bas-103-engineering-mathematics-i.html", keywords: "bas103 engineering mathematics 1 important questions" },
    { title: "💻 PPS (BCS101 / BCS201) Important C Programs", category: "Subject", desc: "Top 15 repeated C programs, pointers & file handling", url: "/syllabus/subjects/subject-bcs-101-programming-for-problem-solving.html", keywords: "bcs101 bcs201 programming problem solving c programs" },
    { title: "⚡ Electrical (BEE101 / BEE201) Important Topics", category: "Subject", desc: "DC Theorems, AC Phasors, Transformers & Machines", url: "/syllabus/subjects/subject-bee-101-fundamentals-of-electrical-engineering.html", keywords: "bee101 bee201 fundamentals electrical engineering" },
    { title: "⚛️ Engineering Physics (BAS101) & Chemistry (BAS102) PYQ", category: "Subject", desc: "Quantum notes & 5-year solved question papers", url: "/syllabus/subjects/subject-bas-101-engineering-physics.html", keywords: "bas101 bas102 engineering physics chemistry pyq" },
    { title: "🌳 Data Structures (BCS301) Algorithms & Notes", category: "Subject", desc: "Trees, Graphs, Sorting, Hashing & Linked List", url: "/syllabus/subjects/subject-bcs-301-data-structures-ds.html", keywords: "bcs301 data structure ds algorithms important questions" },
    { title: "🌱 UHV (BVE301 / KVE301) Important Questions", category: "Subject", desc: "Harmony at 4 levels, diagrams & 7-mark answers", url: "/syllabus/subjects/subject-bve-301-universal-human-values.html", keywords: "uhv bve301 bve401 kve301 universal human values" },
    { title: "🐍 Python Programming (BCC302) Topics & Notes", category: "Subject", desc: "Data types, File I/O, OOP, NumPy & Pandas", url: "/syllabus/subjects/subject-bcc-302-python-programming.html", keywords: "bcc302 bcc402 python programming important topics" },
    { title: "🖥️ COA (BCS302) Important Questions & Notes", category: "Subject", desc: "Pipelining, Cache Mapping, Booth's Algo & DMA", url: "/syllabus/subjects/subject-bcs-302-computer-organization-and-architecture-coa.html", keywords: "bcs302 coa computer organization architecture" },
    { title: "🔢 DSTL (BCS303) PYQ Solutions & Logic Notes", category: "Subject", desc: "Posets, Lattices, Groups, Predicate Logic & Graphs", url: "/syllabus/subjects/subject-bcs-303-discrete-mathematics-dstl.html", keywords: "bcs303 dstl discrete structures theory logic pyq" },
    { title: "🗄️ DBMS (BCS502) Important Questions & SQL", category: "Subject", desc: "ER Diagram, Normalization, BCNF, Transactions", url: "/syllabus/subjects/subject-bcs-502-database-management-systems-dbms.html", keywords: "bcs502 dbms database management system important" },
    { title: "⚙️ DAA (BCS501) Important Topics & Complexity", category: "Subject", desc: "DP, Greedy, Backtracking, Branch & Bound, NP", url: "/syllabus/subjects/subject-bcs-501-design-and-analysis-of-algorithms-daa.html", keywords: "bcs501 daa design analysis algorithms" },
    { title: "🛠️ Compiler Design & Web Technology Notes", category: "Subject", desc: "Parsers, TAC, HTML/CSS/JS, Servlets & JSP", url: "/syllabus/subjects/subject-bcs-601-compiler-design.html", keywords: "compiler design web technology bcs601 bcs503 5th sem" },
    { title: "🌐 Software Engineering & Computer Networks PYQ", category: "Subject", desc: "SDLC, Testing, OSI/TCP-IP, Routing & Congestion", url: "/syllabus/subjects/subject-bcs-602-computer-networks-cn.html", keywords: "software engineering computer networks bcs603 bcs602" },
    { title: "🤖 Artificial Intelligence (BCAI501) Important Topics", category: "Subject", desc: "A* Search, Alpha-Beta Pruning, FOPL & Bayes Nets", url: "/syllabus/subjects/subject-bcai-501-artificial-intelligence.html", keywords: "bcai501 artificial intelligence ai bcs701" },
    { title: "💰 UP Scholarship Status & Correction 2026-27", category: "Scholarship", desc: "Fix marks mismatch, NPCI seeding & institute lock", url: "/admissions/aktu-scholarship-correction-2026-27.html", keywords: "up scholarship status correction date 2026 2027" },
    { title: "🎯 UPTAC Counselling 2027 Dates & Cutoff", category: "Admission", desc: "JEE Main / CUET registration, rounds & closing ranks", url: "/admissions/uptac-counselling-2027-dates-cutoff.html", keywords: "uptac counselling 2027 dates cutoff choice filling" },
    { title: "🏛️ Top Government & Private Colleges Under AKTU", category: "College", desc: "IET, KNIT, BIET, JSS, AKGEC, KIET, GL Bajaj", url: "/admissions/aktu-top-colleges-2026.html", keywords: "top government private colleges aktu ranking" },
    { title: "🚀 AKTU Lateral Entry (B.Tech 2nd Year) Admission", category: "Admission", desc: "CUET UG eligibility, branch rules & cutoffs", url: "/admissions/aktu-lateral-entry-btech-guide-2026.html", keywords: "lateral entry btech 2nd year admission cuet" },
    { title: "🎓 AKTU MBA & MCA Exam Date Sheet 2026-27", category: "Exam", desc: "BMB/KMBN & BMC/KCA semester exam schedules", url: "/exams/aktu-mba-mca-exam-date-sheet-2026-27.html", keywords: "mba mca exam date sheet 2026 2027" },
    { title: "💊 AKTU B.Pharma Important Questions & PCI News", category: "Exam", desc: "BP101T–BP801T 50% passing criteria & exam news", url: "/exams/aktu-bpharma-important-questions-exam-news-2026-27.html", keywords: "bpharma bpharm important questions exam news pci" },
    { title: "📄 AKTU Previous Year Question Papers (PYQ)", category: "Notes", desc: "Solved 5-year university question papers PDF", url: "/syllabus/aktu-previous-year-papers.html", keywords: "previous year question papers pyq solution" },
    { title: "📖 AKTU Syllabus 2026-27 PDF Download", category: "Notes", desc: "All semesters & branches B.Tech/MBA/MCA syllabus", url: "/syllabus/aktu-syllabus-2026.html", keywords: "syllabus 2026 2027 pdf download all semesters" },
    { title: "🔐 AKTU ERP Login & Password Reset Guide", category: "Helpdesk", desc: "Recover forgot password & fix locked ERP account", url: "/erp-login-guide.html", keywords: "erp login password reset kaise kare forgot" },
    { title: "📞 AKTU Student Helpline Number & Email ID", category: "Helpdesk", desc: "Official COE, Registrar & grievance contact details", url: "/resources/aktu-helpline-numbers.html", keywords: "helpline number email id grievance contact" },
    { title: "💼 AKTU Off-Campus & On-Campus Placements", category: "Placement", desc: "Hiring drives, mass recruiters & prep roadmaps", url: "/placements/aktu-off-campus-hiring-drives-2026.html", keywords: "off campus on campus placement updates hiring" },
    { title: "🎥 Best YouTube Channels for AKTU B.Tech", category: "Guide", desc: "Subject-wise free playlists for 1st to 4th year", url: "/blog/best-youtube-channels-aktu-btech-preparation.html", keywords: "best youtube channels aktu btech preparation" },
    { title: "💡 AKTU Final Year Project Ideas (CSE / IT)", category: "Guide", desc: "AI, Web, Cloud & Blockchain major project topics", url: "/blog/final-year-project-ideas.html", keywords: "final year project ideas cse it btech" },
    { title: "📢 AKTU Circular Today (Official Notices)", category: "Updates", desc: "Latest AKTU university circulars & PDF notices", url: "/resources/aktu-latest-circulars-2026.html", keywords: "circular today official notice updates aktu.ac.in" },
    { title: "📋 AKTU 75% Attendance & Bunk Calculator", category: "Tool", desc: "Find safe bunks & medical leave allowance", url: "/tools/aktu-attendance-bunk-calculator.html", keywords: "attendance bunk 75 percent medical debar" },
    { title: "🏛️ IET Lucknow (Code 052) Profile", category: "College", desc: "Top Govt College - Cutoffs, Fees & Placements", url: "/colleges/profiles/institute-of-engineering-and-technology-iet-lucknow-profile.html", keywords: "052 iet lucknow govt" }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.initHeroSearch = function(inputId, resultsId) {
    const input = document.getElementById(inputId);
    const results = document.getElementById(resultsId);
    if (!input || !results) return;

    input.addEventListener('input', function() {
      const q = this.value.trim().toLowerCase();
      if (!q || q.length < 2) {
        results.innerHTML = '';
        results.style.display = 'none';
        return;
      }

      const matches = searchableIndex.filter(item => {
        return item.title.toLowerCase().includes(q) ||
               item.keywords.toLowerCase().includes(q) ||
               item.desc.toLowerCase().includes(q) ||
               item.category.toLowerCase().includes(q);
      }).slice(0, 8);

      if (!matches.length) {
        results.innerHTML = '<div style="padding:14px; color:#94a3b8; font-size:13px; text-align:center;">No matching tools, subjects, or guides found for "' + escapeHtml(q) + '"</div>';
        results.style.display = 'block';
        return;
      }

      let html = '';
      matches.forEach(item => {
        html += `
          <a href="${escapeHtml(item.url)}" style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid #f1f5f9; text-decoration:none; color:#0f172a; transition:background 0.15s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='white'">
            <div>
              <div style="font-weight:700; font-size:14px; color:#1e293b;">${escapeHtml(item.title)}</div>
              <div style="font-size:12px; color:#64748b; margin-top:2px;">${escapeHtml(item.desc)}</div>
            </div>
            <span style="font-size:11px; font-weight:700; padding:3px 8px; border-radius:12px; background:#eff6ff; color:#2563eb; text-transform:uppercase; flex-shrink:0; margin-left:8px;">${escapeHtml(item.category)}</span>
          </a>
        `;
      });
      results.innerHTML = html;
      results.style.display = 'block';
    });

    document.addEventListener('click', function(e) {
      if (!input.contains(e.target) && !results.contains(e.target)) {
        results.style.display = 'none';
      }
    });
  };
})();
