const ntcExtra = {
  certNo: "085266400552850",
  mother: "MUNESH DEVI",
  admSession: "Aug 2022",
  issueDate: "14 Aug 2024",
  address: "Near Bikaner Road, Industrial Area, Nagaur, Rajasthan - 341001",
  years1200: [
    { sno: 1, yr: "Year-1", ttM: 100, ttS: 72, esM: 50, esS: 38, tpM: 250, tpS: 215, faM: 200, faS: 168 },
    { sno: 2, yr: "Year-2", ttM: 100, ttS: 70, esM: 50, esS: 40, tpM: 250, tpS: 215, faM: 200, faS: 176 }
  ]
};

function getVerifyQr() {
  const link = window.location.origin + "/verify.html";
  return "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" + encodeURIComponent(link);
}

function printDoc(mode) {
  let s = document.getElementById("dynPage");
  if (!s) { s = document.createElement("style"); s.id = "dynPage"; document.head.appendChild(s); }
  s.textContent = mode === "portrait" ? "@page{size:A4 portrait;margin:5mm}" : "@page{size:A4 landscape;margin:4mm}";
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
  student.printDate = ntcExtra.issueDate;
  student.issueDate = ntcExtra.issueDate;
  const map = { rReg: student.prnNo, rRoll: student.rollNo, rSession: student.session, rSystem: student.system, rName: student.name, rDob: student.dobText, rFather: student.father, rExam: student.exam, rTrade: student.trade, rNsqf: student.nsqf, rType: student.traineeType, rDuration: student.duration, rInstitute: student.institute, rDistrict: student.district, rState: student.state, rResultText: student.status, rPrintDate: student.printDate, rIssueDate: student.issueDate };
  Object.keys(map).forEach((k) => (document.getElementById(k).textContent = map[k]));
  document.getElementById("rPhoto").src = student.photo;
  document.getElementById("rQr").src = getVerifyQr();

  const th = document.querySelector(".marks-table thead");
  if (th) th.innerHTML = `<tr><th rowspan="2" style="width:42px">S. No.</th><th rowspan="2" style="width:68px">Year</th><th colspan="2">Trade Theory (incl. WCS &amp; ED)</th><th colspan="2">Employability Skills</th><th colspan="2">Trade Practical</th><th colspan="2">Formative Assessment</th><th colspan="2">Total</th></tr><tr><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th><th>Max Marks</th><th>Marks Secured</th></tr>`;

  let tTT = 0, tES = 0, tTP = 0, tFA = 0, rows = "";
  ntcExtra.years1200.forEach((y) => {
    const sec = y.ttS + y.esS + y.tpS + y.faS;
    tTT += y.ttS; tES += y.esS; tTP += y.tpS; tFA += y.faS;
    rows += `<tr><td>${y.sno}</td><td>${y.yr}</td><td>${y.ttM}</td><td>${y.ttS}</td><td>${y.esM}</td><td>${y.esS}</td><td>${y.tpM}</td><td>${y.tpS}</td><td>${y.faM}</td><td>${y.faS}</td><td>600</td><td>${sec}</td></tr>`;
  });
  rows += `<tr class="total-row"><td colspan="2">Total</td><td>200</td><td>${tTT}</td><td>100</td><td>${tES}</td><td>500</td><td>${tTP}</td><td>400</td><td>${tFA}</td><td>1200</td><td>${tTT + tES + tTP + tFA}</td></tr>`;
  document.getElementById("rMarksBody").innerHTML = rows;
  switchView("marksheetView");
};

function openNtc() {
  const qr = getVerifyQr();
  document.getElementById("nQr1").src = qr;
  document.getElementById("nQr2").src = qr;
  switchView("ntcView");
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.brand-emblem img,.center-title img,.ntc-emb{mix-blend-mode:multiply;filter:contrast(1.18) brightness(1.06)}.marksheet{border:4px double #1e3a5f!important;position:relative}.dl-bar{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.btn-ntc{background:#0c4a9e;color:#fff;border:none;padding:11px 14px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer}.btn-ms{background:#df6d14;color:#fff;border:none;padding:11px 14px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer}.dig-box{border:1px solid #cbd5e1;border-radius:4px;padding:4px 8px;font-family:Arial,sans-serif;font-size:9px;text-align:left;line-height:1.35;background:#f8fafc;display:inline-flex;align-items:center;gap:6px}.ntc-wrap{max-width:830px;margin:16px auto 30px;padding:0 10px}.ntc-sheet{width:794px;margin:0 auto;background:#fff;padding:14px 18px;font-family:"Times New Roman",Georgia,serif;color:#111}.ntc-main{border:5px double #1e3a5f;padding:14px 18px;position:relative;overflow:hidden}.ntc-wm{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:240px;opacity:.06;pointer-events:none}.ntc-top{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:6px}.ntc-hd{display:grid;grid-template-columns:92px 1fr 92px;gap:10px;align-items:start;text-align:center}.ntc-ph{width:86px;height:106px;border:1px solid #222;padding:2px}.ntc-ph img{width:100%;height:100%;object-fit:cover;display:block}.ntc-qr img{width:88px;height:88px;display:block;margin-left:auto}.ntc-c h2{font-size:13.5px;margin:1px 0}.ntc-c h3{font-size:12px;font-weight:700;margin:1px 0}.ntc-row{display:flex;align-items:baseline;gap:6px;font-size:12.5px;margin:5px 0;line-height:1.35}.ntc-val{flex:1;border-bottom:1px dashed #555;padding:0 4px;font-weight:700}.ntc-ft{display:flex;justify-content:space-between;align-items:flex-end;margin-top:12px;gap:10px}.cut-ln{text-align:center;font-size:10px;color:#555;margin:10px 0;border-top:1px dashed #666;line-height:0}.cut-ln span{background:#fff;padding:0 10px}.p-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}.p-card{border:2px solid #1e3a5f;padding:8px 10px;font-size:9.5px;line-height:1.42}.p-row{display:flex;gap:4px;margin:2px 0}.p-val{flex:1;border-bottom:1px dashed #777;font-weight:700}@media(max-width:560px){.dl-bar{grid-template-columns:1fr}}@media print{.ntc-wrap{margin:0;padding:0;max-width:100%}.ntc-sheet{width:100%;padding:4px;page-break-inside:avoid}}`;
  document.head.appendChild(st);

  // Listing me Marksheet + Certificate dono download buttons
  const lb = document.querySelector("#listingView .card-body");
  if (lb) lb.insertAdjacentHTML("beforeend", `<div class="dl-bar"><button class="btn-ms" onclick="openMarksheet()">View / Download Consolidated Marksheet</button><button class="btn-ntc" onclick="openNtc()">View / Download National Trade Certificate (NTC)</button></div>`);

  // Marksheet controls, footnote & signature fix
  const mc = document.querySelector("#marksheetView .controls");
  if (mc) mc.innerHTML = `<button class="btn-back-orange" onclick="openListing()">&larr; Back</button><div class="status-badge">Result: Pass</div><button class="btn-ntc" style="padding:7px 14px;font-size:12px" onclick="openNtc()">Open Certificate (NTC)</button><button class="btn-submit" style="padding:8px 16px" onclick="printDoc('landscape')">Print / Save PDF</button>`;
  const fn = document.querySelector(".footnote");
  if (fn) fn.textContent = "*Minimum pass marks in Theory Subjects (Trade Theory & Employability Skills) - 33% and in Practical & Formative Assessment - 60%.";
  const sb = document.querySelector(".sign-block");
  if (sb) sb.innerHTML = `<div class="dig-box"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="#16a34a" stroke-width="3" fill="none" stroke-linecap="round"/></svg><div><strong>Digitally Verified</strong><br/>Controller / Member Secretary, NCVT<br/>Date: 14 Aug 2024</div></div><div class="sign-title" style="margin-top:4px">Member Secretary NCVT</div>`;

  // NTC + Pocket NTC View
  const sec = document.createElement("div");
  sec.id = "ntcView"; sec.className = "ntc-wrap hidden";
  sec.innerHTML = `<div class="controls no-print"><button class="btn-back-orange" onclick="openListing()">&larr; Back</button><button class="btn-ms" style="padding:7px 14px;font-size:12px" onclick="openMarksheet()">Open Marksheet</button><button class="btn-submit" style="padding:8px 16px" onclick="printDoc('portrait')">Print / Save PDF (Portrait)</button></div>
  <div class="sheet-scroll"><div class="ntc-sheet"><div class="ntc-main">
    <img src="emblem.png" class="ntc-wm ntc-emb" alt=""/>
    <div class="ntc-top"><span>Reg No. (पंजीकरण संख्या): ${student.prnNo}</span><span>Certificate No. (प्रमाणपत्र संख्या): ${ntcExtra.certNo}</span></div>
    <div class="ntc-hd">
      <div class="ntc-ph"><img src="${student.photo}" alt="Photo"/></div>
      <div class="ntc-c">
        <img src="emblem.png" class="ntc-emb" style="height:40px;margin:0 auto 2px;display:block" alt="Emblem"/>
        <div style="font-size:9.5px;font-weight:700">सत्यमेव जयते</div>
        <h2>GOVERNMENT OF INDIA</h2>
        <div style="font-size:10.5px;font-weight:700">कौशल विकास एवं उद्यमशीलता मंत्रालय</div>
        <h3>MINISTRY OF SKILL DEVELOPMENT AND ENTREPRENEURSHIP</h3>
        <div style="font-size:10.5px;font-weight:700">प्रशिक्षण महानिदेशालय &middot; DIRECTORATE GENERAL OF TRAINING</div>
        <div style="font-size:13px;font-weight:700;color:#1e3a5f;margin-top:3px">राष्ट्रीय व्यवसाय प्रमाण-पत्र / NATIONAL TRADE CERTIFICATE</div>
      </div>
      <div class="ntc-qr"><img id="nQr1" src="" alt="QR"/></div>
    </div>
    <div style="font-size:12px;font-weight:700;margin:8px 0 4px">प्रमाणित किया जाता है कि / This is to certify that</div>
    <div class="ntc-row"><span>श्री/श्रीमती/कुमारी Shri/Smt/Kumari</span><span class="ntc-val">${student.name}</span></div>
    <div class="ntc-row"><span>पुत्र/पत्नी/पुत्री श्री Son/Wife/Daughter of Shri</span><span class="ntc-val">${student.father}</span></div>
    <div class="ntc-row"><span>माता का नाम श्रीमती Mother's Name Smt.</span><span class="ntc-val">${ntcExtra.mother}</span><span>जन्म तिथि DOB</span><span class="ntc-val" style="flex:.45">${student.dobText}</span></div>
    <div class="ntc-row"><span>संस्था का नाम Name of the Institute</span><span class="ntc-val">${student.institute}</span></div>
    <div class="ntc-row"><span>पता Address</span><span class="ntc-val">${ntcExtra.address}</span></div>
    <div class="ntc-row"><span>जिला District</span><span class="ntc-val" style="flex:.6">${student.district}</span><span>राज्य State</span><span class="ntc-val" style="flex:.6">${student.state}</span><span>NSQF स्तर Level</span><span class="ntc-val" style="flex:.25;text-align:center">${student.nsqf}</span></div>
    <div class="ntc-row"><span>व्यवसाय का नाम Name of the Trade</span><span class="ntc-val">${student.trade.toUpperCase()}</span><span>प्रशिक्षण अवधि Duration</span><span class="ntc-val" style="flex:.35">${student.duration}</span></div>
    <div class="ntc-row"><span>प्रवेश सत्र Admission Session</span><span class="ntc-val" style="flex:.45">${ntcExtra.admSession}</span><span>अखिल भारतीय व्यवसाय परीक्षा उत्तीर्ण AITT Month-Year</span><span class="ntc-val" style="flex:.45">${student.exam}</span></div>
    <div style="font-size:12px;font-weight:700;margin-top:5px">उन्हें राष्ट्रीय व्यवसाय प्रमाण-पत्र प्रदान किया जाता है / is hereby awarded this National Trade Certificate.</div>
    <div class="ntc-ft">
      <div style="font-size:12px"><strong>नई दिल्ली / New Delhi</strong><br/><strong>दिनांक / Date:</strong> ${ntcExtra.issueDate}</div>
      <div style="text-align:center"><svg width="128" height="36" viewBox="0 0 180 50"><path d="M8 38L20 12L30 28L42 10" stroke="#ea580c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="24" cy="8" r="4" fill="#16a34a"/><text x="50" y="28" font-family="Arial" font-size="22" font-weight="800" fill="#162f6a">Skill India</text><text x="50" y="43" font-family="Arial" font-size="11" font-weight="700" fill="#334155">कौशल भारत - कुशल भारत</text></svg></div>
      <div style="text-align:center"><div class="dig-box"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="#16a34a" stroke-width="3" fill="none" stroke-linecap="round"/></svg><div><strong>Signature valid.</strong><br/>Digitally signed by Dr. Trishaljit Sethi<br/>Controller of Examination, DGT<br/>Date: 2024.08.14 14:22:18 +05:30</div></div><div style="font-size:10.5px;font-weight:700;margin-top:3px">परीक्षा नियंत्रक / Controller of Examination, DGT</div></div>
    </div>
    <div style="font-size:9px;font-style:italic;border-top:1px solid #cbd5e1;margin-top:8px;padding-top:4px;line-height:1.35">DGT is recognized as Awarding Body by NCVET. This is a digitally signed, computer generated Certificate. Authenticity can be verified by scanning the QR code printed above.</div>
  </div>
  <div class="cut-ln"><span>FRONT &nbsp;&middot;&nbsp; Cut from this line and use as pocket NTC &nbsp;&middot;&nbsp; BACK</span></div>
  <div class="p-grid">
    <div class="p-card">
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:8.5px;margin-bottom:4px"><span>Reg No: ${student.prnNo}</span><span>Cert No: ${ntcExtra.certNo}</span></div>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><img src="${student.photo}" style="width:46px;height:56px;object-fit:cover;border:1px solid #333"/><div style="flex:1;text-align:center;font-weight:700;font-size:8px;line-height:1.25"><img src="emblem.png" class="ntc-emb" style="height:22px;display:block;margin:0 auto 2px"/>GOVERNMENT OF INDIA<br/>MSDE &middot; DGT<br/>NATIONAL TRADE CERTIFICATE</div><img id="nQr2" src="" style="width:52px;height:52px"/></div>
      <div class="p-row"><span>Name:</span><span class="p-val">${student.name}</span></div>
      <div class="p-row"><span>Father:</span><span class="p-val">${student.father}</span></div>
      <div class="p-row"><span>Mother:</span><span class="p-val">${ntcExtra.mother}</span></div>
      <div class="p-row"><span>DOB:</span><span class="p-val">${student.dobText}</span><span>NSQF:</span><span class="p-val" style="flex:.3">${student.nsqf}</span></div>
      <div class="p-row"><span>Trade:</span><span class="p-val">${student.trade.toUpperCase()}</span></div>
    </div>
    <div class="p-card">
      <div class="p-row"><span>Institute:</span><span class="p-val">${student.institute}</span></div>
      <div class="p-row"><span>Address:</span><span class="p-val">${ntcExtra.address}</span></div>
      <div class="p-row"><span>District:</span><span class="p-val">${student.district}</span><span>State:</span><span class="p-val">${student.state}</span></div>
      <div class="p-row"><span>Duration:</span><span class="p-val">${student.duration}</span><span>Session:</span><span class="p-val">${ntcExtra.admSession}</span></div>
      <div class="p-row"><span>AITT Passed:</span><span class="p-val">${student.exam}</span><span>Type:</span><span class="p-val">${student.traineeType}</span></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:10px;font-size:8.5px"><div><strong>New Delhi</strong><br/>Date: ${ntcExtra.issueDate}</div><div style="text-align:right;font-weight:700;color:#16a34a">Digitally Signed &#10004;<br/><span style="color:#111">Controller of Examination, DGT</span></div></div>
    </div>
  </div></div></div>`;
  document.body.appendChild(sec);
  views.push("ntcView");

  const vp = new URLSearchParams(window.location.search).get("view");
  if (vp === "result") openResultSearch();
});
