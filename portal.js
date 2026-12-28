const dgtData = {
  certNo: "240840001052850",
  mother: "MUNESH DEVI",
  fatherPrefix: "SH. MAHENDRA DHANKA",
  dobHyphen: "06-Aug-2001",
  tradeNsqf: "Electrician (NSQF)",
  admSession: "Aug 2022",
  examMonth: "Jul",
  examYear: "2024",
  issueDate: "14-Aug-2024",
  printDate: "14 Aug 2024",
  instOnly: "PR08001143-NISHKAM PRIVATE INDUSTRIAL TRAINING INSTITUTE",
  realAddr: "NEAR 101 NO RAILWAY GATE MERTA ROAD",
  fullAddr: "PR08001143-NISHKAM PRIVATE INDUSTRIAL TRAINING INSTITUTE, NEAR 101 NO RAILWAY GATE MERTA ROAD, NAGAUR, RAJASTHAN",
  years: [
    { sno: 1, yr: "Year-1", ttM: 100, ttS: 72, esM: 50, esS: 38, tpM: 250, tpS: 215, faM: 200, faS: 168 },
    { sno: 2, yr: "Year-2", ttM: 100, ttS: 70, esM: 50, esS: 40, tpM: 250, tpS: 215, faM: 200, faS: 176 }
  ]
};

const coeSig = `<svg class="coe-sig" viewBox="0 0 140 38" fill="none"><path d="M12 28C8 14,22 7,26 18C20 24,14 28,22 29C32 30,36 12,41 24C45 30,51 15,57 23C62 28,69 11,73 25C77 29,85 16,93 21C101 26,111 9,107 27C105 31,117 22,128 23M16 32Q68 27 126 28" stroke="#444" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function getVerifyQr() {
  return "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(window.location.origin + "/verify.html");
}

function printDoc(mode) {
  let s = document.getElementById("dynPage");
  if (!s) { s = document.createElement("style"); s.id = "dynPage"; document.head.appendChild(s); }
  s.textContent = mode === "portrait" ? "@page{size:A4 portrait;margin:4mm}" : "@page{size:A4 landscape;margin:5mm}";
  setTimeout(() => window.print(), 60);
}

handleSearch = function () {
  const scheme = document.querySelector('input[name="scheme"]:checked').value;
  const prn = document.getElementById("prnInput").value.trim().toUpperCase();
  const dob = document.getElementById("dobInput").value;
  const err = document.getElementById("errMsg");
  if (!prn || !dob) { err.textContent = "Please enter PRN No and DOB."; return; }
  if (scheme !== student.scheme || (prn !== student.prnNo && prn !== student.rollNo) || dob !== student.dobIso) {
    err.textContent = "No record found. Check Scheme, PRN No and DOB."; return;
  }
  err.textContent = "";
  document.getElementById("listingBody").innerHTML = [1, 2].map((yr) => `
    <tr onclick="openMarksheet()">
      <td>Mains</td><td>${student.admissionYear}</td><td>${yr}</td>
      <td>${student.prnNo}</td><td>${student.name}</td><td>${student.instCode}</td><td>${student.instShort}</td>
    </tr>`).join("");
  openListing();
};

openMarksheet = function () {
  const qr = getVerifyQr();
  let tTT = 0, tES = 0, tTP = 0, tFA = 0, rows = "";
  dgtData.years.forEach((y) => {
    const sec = y.ttS + y.esS + y.tpS + y.faS;
    tTT += y.ttS; tES += y.esS; tTP += y.tpS; tFA += y.faS;
    rows += `<tr><td>${y.sno}</td><td>${y.yr}</td><td>${y.ttM}</td><td>${y.ttS}</td><td>${y.esM}</td><td>${y.esS}</td><td>${y.tpM}</td><td>${y.tpS}</td><td>${y.faM}</td><td>${y.faS}</td><td>600</td><td>${sec}</td></tr>`;
  });
  rows += `<tr class="t-tot"><td colspan="2">Total</td><td>200</td><td>${tTT}</td><td>100</td><td>${tES}</td><td>500</td><td>${tTP}</td><td>400</td><td>${tFA}</td><td>1200</td><td>${tTT + tES + tTP + tFA}</td></tr>`;

  document.querySelector(".marksheet").innerHTML = `
    <div class="d-top"><div><strong>Reg No.:</strong> ${student.prnNo}</div><div><strong>Roll No.:</strong> ${student.rollNo}</div></div>
    <div class="d-head">
      <div class="d-ph"><img src="${student.photo}" alt="Photo"/></div>
      <div class="d-mid">
        <img src="emblem.png" class="emb-fix" alt="Emblem"/>
        <div class="d-h1">CONSOLIDATED STATEMENT OF MARKS FOR AITT CONDUCTED BY D.G.T.</div>
        <div class="d-h2">Directorate General of Training (DGT)*</div>
        <div class="d-h2">Craftsmen Training Scheme (CTS)</div>
        <div class="d-h3">Academic Session - ${dgtData.admSession}</div>
        <div class="d-h3">${student.system}</div>
      </div>
      <div class="d-qr"><img src="${qr}" alt="QR"/></div>
    </div>
    <div class="d-info">
      <div class="d-ir"><div class="d-f" style="flex:1.45"><span class="d-l">Name</span><span class="d-v">${student.name}</span></div><div class="d-f" style="flex:1"><span class="d-la">Date of Birth</span><span class="d-v">${student.dobText}</span></div></div>
      <div class="d-ir"><div class="d-f" style="flex:1.45"><span class="d-l">Father/Guardian Name</span><span class="d-v">${dgtData.fatherPrefix}</span></div><div class="d-f" style="flex:1"><span class="d-la">Exam Month-Year</span><span class="d-v">${student.exam}</span></div></div>
      <div class="d-ir"><div class="d-f" style="flex:1.15"><span class="d-l">Trade Name</span><span class="d-v">${dgtData.tradeNsqf}</span></div><div class="d-f" style="flex:.55"><span class="d-la">NSQF Level</span><span class="d-v" style="text-align:center">${student.nsqf}</span></div><div class="d-f" style="flex:.75"><span class="d-la">Trainee Type</span><span class="d-v">${student.traineeType}</span></div></div>
      <div class="d-ir"><div class="d-f" style="flex:1"><span class="d-l">ITI Name &amp; Address</span><span class="d-v">${dgtData.fullAddr}</span></div></div>
    </div>
    <table class="d-tbl">
      <thead>
        <tr><th rowspan="2" style="width:44px">S.No.</th><th rowspan="2" style="width:66px">Year</th><th colspan="2">Trade Theory (incl. WCS &amp; ED)</th><th colspan="2">Employability Skills</th><th colspan="2">Trade Practical</th><th colspan="2">Formative Assessment</th><th colspan="2">Total</th></tr>
        <tr><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="d-res"><span><strong>RESULT DATE:</strong> <span class="d-ul">${dgtData.issueDate}</span></span><span><strong>RESULT:</strong> <span class="d-ul" style="min-width:160px">${student.status}</span></span></div>
    <div class="d-note">Note: 1. Minimum pass marks for theoretical paper-33%, for Practical and Formative assessment- 60%<br/>* Directorate General of Training (DGT) is recognised as awarding body by NCVET.</div>
    <div class="d-ft">
      <div class="d-fl"><div><strong>New Delhi</strong></div><div style="margin-top:6px"><strong>Date of Printing</strong> <span class="d-ul">${dgtData.printDate}</span></div></div>
      <div class="d-fr">${coeSig}<div class="d-ct">Controller of Examination</div></div>
    </div>
    <p class="d-dis">This is a computer generated Mark Sheet and it does not require any physical signature or attestation. All contents of this Mark Sheet can be verified for authenticity by the process of online verification through scanning the QR code printed above. The verification can also be done by visiting NCVTMIS portal (https://ncvtmis.gov.in/Pages/MarkSheet/Validate.aspx) and entering the roll number.</p>
    <p class="d-dis">The DGT shall not be responsible for any direct or indirect financial losses, any loss of goodwill or reputation, or any other loss or damage caused by any incorrect / fraudulent information in this computer generated certificate that cannot be validated on the NCVTMIS portal. DGT also reserves the right to take appropriate legal action in such cases.</p>`;
  switchView("marksheetView");
};
