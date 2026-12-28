function openNtc() {
  const qr = getVerifyQr();
  document.getElementById("nQr1").src = qr;
  document.getElementById("nQr2").src = qr;
  switchView("ntcView");
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.brand-emblem img,.emb-fix{mix-blend-mode:multiply;filter:contrast(1.16) brightness(1.06)}
  .dl-bar{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
  .btn-ntc{background:#0c4a9e;color:#fff;border:none;padding:11px 14px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer}
  .btn-ms{background:#df6d14;color:#fff;border:none;padding:11px 14px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer}
  .marksheet{border:none!important;width:980px;padding:18px 26px!important;font-family:"Times New Roman",Georgia,serif;color:#111}
  .d-top{display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:4px}
  .d-head{display:grid;grid-template-columns:104px 1fr 104px;gap:10px;align-items:start;margin-bottom:10px}
  .d-ph{width:92px;height:112px;border:1px solid #999;padding:2px}.d-ph img{width:100%;height:100%;object-fit:cover;display:block}
  .d-qr img{width:96px;height:96px;display:block;margin-left:auto}
  .d-mid{text-align:center}.d-mid img{height:66px;display:block;margin:0 auto 4px}
  .d-h1{font-size:13.5px;font-weight:700;letter-spacing:.2px}.d-h2{font-size:12.5px;font-weight:700;line-height:1.25}.d-h3{font-size:12.5px;font-weight:700;line-height:1.3;margin-top:3px}
  .d-info{font-size:13px;margin:8px 0 10px}.d-ir{display:flex;gap:16px;margin-bottom:5px;align-items:flex-end}.d-f{display:flex;gap:8px;align-items:flex-end}
  .d-l{font-weight:700;min-width:142px;text-align:right;white-space:nowrap}.d-la{font-weight:700;white-space:nowrap}.d-v{flex:1;border-bottom:1.2px dotted #333;padding:0 5px 1px;font-size:12.5px}
  .d-tbl{width:100%;border-collapse:collapse;font-size:12px;text-align:center;margin-top:8px}.d-tbl th,.d-tbl td{border:1px solid #bbb;padding:5px 4px}.d-tbl th{font-weight:700;background:#fff}.d-tbl .t-tot td{font-weight:700}
  .d-res{display:flex;gap:36px;font-size:12.5px;margin:8px 0 5px}.d-ul{display:inline-block;min-width:110px;border-bottom:1.2px dotted #333;padding:0 6px;font-weight:700;font-style:italic}
  .d-note{font-size:11.5px;font-weight:700;line-height:1.4;margin-bottom:8px}
  .d-ft{display:flex;justify-content:space-between;align-items:flex-end;margin:10px 0 8px;font-size:12.5px}
  .d-fr{text-align:center;min-width:190px}.coe-sig{width:118px;height:32px;display:block;margin:0 auto 1px}.d-ct{font-weight:700;border-top:1px dotted #555;padding-top:2px;font-size:12px}
  .d-dis{font-size:10px;font-style:italic;line-height:1.34;color:#222;margin-top:4px;text-align:justify}
  .ntc-wrap{max-width:820px;margin:16px auto 30px;padding:0 10px}
  .ntc-sheet{width:794px;min-height:1095px;margin:0 auto;background:#fff;padding:14px 16px;font-family:"Times New Roman",Georgia,serif;color:#111;display:flex;flex-direction:column;justify-content:space-between}
  .ntc-box{border:1.2px solid #333;outline:1.2px solid #333;outline-offset:2px;padding:12px 16px;position:relative;overflow:hidden}
  .ntc-main{flex:1;display:flex;flex-direction:column;justify-content:space-between}
  .ntc-top{display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px}
  .ntc-hd{display:grid;grid-template-columns:92px 1fr 96px;gap:8px;align-items:start;text-align:center;margin-bottom:6px}
  .ntc-ph{width:82px;height:102px;border:1px solid #bbb}.ntc-ph img{width:100%;height:100%;object-fit:cover;display:block}
  .ntc-qr img{width:92px;height:92px;display:block;margin-left:auto}
  .ntc-c img{height:50px;display:block;margin:0 auto 2px}.ntc-c div{line-height:1.28}
  .n-r{display:flex;align-items:baseline;gap:6px;font-size:12px;margin:4.5px 0;line-height:1.35;position:relative;z-index:2}
  .n-v{flex:1;border-bottom:1px solid #999;padding:0 6px;font-weight:700;font-style:italic;font-size:12px}
  .si-wm{position:absolute;left:50%;bottom:54px;transform:translateX(-50%);text-align:center;opacity:.14;pointer-events:none;z-index:1;white-space:nowrap;font-family:Arial,sans-serif}
  .si-wm b{font-size:52px;font-weight:900;color:#475569;display:block;line-height:1}.si-wm span{font-size:21px;font-weight:700;color:#475569}
  .ntc-ft{display:flex;justify-content:space-between;align-items:flex-end;margin-top:14px;position:relative;z-index:2}
  .cut-ln{text-align:center;font-size:9.5px;color:#333;margin:10px 0;border-top:1px dashed #333;line-height:0}.cut-ln span{background:#fff;padding:0 10px;font-weight:700}
  .p-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;min-height:335px}
  .p-card{border:1.2px solid #333;outline:1.2px solid #333;outline-offset:2px;padding:8px 10px;font-size:9.5px;display:flex;flex-direction:column;justify-content:space-between}
  .p-r{display:flex;gap:4px;margin:3px 0;align-items:baseline}.p-v{flex:1;border-bottom:1px solid #999;font-weight:700;font-style:italic;padding:0 3px}
  @media(max-width:560px){.dl-bar{grid-template-columns:1fr}}
  @media print{.ntc-wrap{margin:0;padding:0;max-width:100%}.ntc-sheet{width:100%;min-height:282mm;padding:2mm}.marksheet{width:100%!important;padding:4mm 6mm!important}}`;
  document.head.appendChild(st);

  const lb = document.querySelector("#listingView .card-body");
  if (lb) lb.insertAdjacentHTML("beforeend", `<div class="dl-bar"><button class="btn-ms" onclick="openMarksheet()">View / Download Consolidated Marksheet</button><button class="btn-ntc" onclick="openNtc()">View / Download National Trade Certificate (NTC)</button></div>`);

  const mc = document.querySelector("#marksheetView .controls");
  if (mc) mc.innerHTML = `<button class="btn-back-orange" onclick="openListing()">&larr; Back</button><div class="status-badge">Result: Pass</div><button class="btn-ntc" style="padding:7px 14px;font-size:12px" onclick="openNtc()">Open Certificate (NTC)</button><button class="btn-submit" style="padding:8px 16px" onclick="printDoc('landscape')">Print / Save PDF</button>`;
  const sh = document.querySelector(".scroll-hint");
  if (sh) sh.innerHTML = `<strong>Zaroori:</strong> Mobile Chrome me PDF save karte waqt Paper Size <strong>ISO A4</strong> aur Orientation <strong>Landscape</strong> select karein (tabhi poora page bharega).`;

  const sec = document.createElement("div");
  sec.id = "ntcView"; sec.className = "ntc-wrap hidden";
  sec.innerHTML = `<div class="controls no-print"><button class="btn-back-orange" onclick="openListing()">&larr; Back</button><button class="btn-ms" style="padding:7px 14px;font-size:12px" onclick="openMarksheet()">Open Marksheet</button><button class="btn-submit" style="padding:8px 16px" onclick="printDoc('portrait')">Print / Save PDF (Portrait)</button></div>
  <div class="scroll-hint no-print"><strong>Zaroori:</strong> Certificate PDF save karte waqt Paper Size <strong>ISO A4</strong> aur Orientation <strong>Portrait</strong> rakhein.</div>
  <div class="sheet-scroll"><div class="ntc-sheet">
    <div class="ntc-box ntc-main">
      <div class="si-wm"><b>Skill India</b><span>कौशल भारत - कुशल भारत</span></div>
      <div>
        <div class="ntc-top"><span>पंजी. सं. Reg. No. ${student.prnNo}</span><span>प्रमाण-पत्र सं. Certificate No. ${dgtData.certNo}</span></div>
        <div class="ntc-hd">
          <div class="ntc-ph"><img src="${student.photo}" alt="Photo"/></div>
          <div class="ntc-c">
            <img src="emblem.png" class="emb-fix" alt="Emblem"/>
            <div style="font-size:9px;font-weight:700">सत्यमेव जयते</div>
            <div style="font-size:13px;font-weight:700">GOVERNMENT OF INDIA</div>
            <div style="font-size:9.5px;font-weight:700">कौशल विकास एवं उद्यमशीलता मंत्रालय</div>
            <div style="font-size:11px;font-weight:700">MINISTRY OF SKILL DEVELOPMENT AND ENTREPRENEURSHIP</div>
            <div style="font-size:9.5px;font-weight:700">प्रशिक्षण महानिदेशालय</div>
            <div style="font-size:11px;font-weight:700">DIRECTORATE GENERAL OF TRAINING</div>
            <div style="font-size:10px;font-weight:700">राष्ट्रीय व्यवसाय प्रमाण पत्र</div>
            <div style="font-size:13px;font-weight:700;margin-top:1px">NATIONAL TRADE CERTIFICATE</div>
          </div>
          <div class="ntc-qr"><img id="nQr1" src="" alt="QR"/></div>
        </div>
        <div style="font-size:11.5px;margin:4px 0">प्रमाणित किया जाता है कि This is to certify that</div>
        <div class="n-r"><span>श्री/श्रीमती/कुमारी Shri/Smt/Kumari</span><span class="n-v">${student.name}</span></div>
        <div class="n-r"><span>पुत्र/पत्नी/पुत्री श्री Son/Wife/Daughter of Shri</span><span class="n-v">${student.father}</span></div>
        <div class="n-r"><span>माता का नाम श्रीमती Mother's name Smt.</span><span class="n-v">${dgtData.mother}</span></div>
        <div class="n-r"><span>जन्म तिथि Date of Birth</span><span class="n-v">${dgtData.dobHyphen}</span></div>
        <div class="n-r"><span>संस्था का नाम Name of the Institute</span><span class="n-v">${dgtData.instOnly}</span></div>
        <div class="n-r"><span>पता Address</span><span class="n-v">${dgtData.realAddr}</span></div>
        <div class="n-r"><span>जिला District</span><span class="n-v">${student.district.toUpperCase()}</span><span>राज्य State</span><span class="n-v">${student.state.toUpperCase()}</span></div>
        <div class="n-r"><span>व्यवसाय का नाम Name of the Trade</span><span class="n-v">${dgtData.tradeNsqf}</span><span>NSQF स्तर Level</span><span class="n-v" style="flex:.35;text-align:center">${student.nsqf}</span></div>
        <div class="n-r"><span>प्रशिक्षण की अवधि Training Duration</span><span class="n-v" style="flex:.45">2 Year</span><span>प्रवेश सत्र Admission Session</span><span class="n-v">${dgtData.admSession}</span></div>
        <div class="n-r"><span>जो अखिल भारतीय व्यवसाय परीक्षा having passed All India Trade Test, माह Month</span><span class="n-v" style="flex:.3;text-align:center">${dgtData.examMonth}</span><span>वर्ष Year</span><span class="n-v" style="flex:.3;text-align:center">${dgtData.examYear}</span></div>
        <div style="font-size:11.5px;margin-top:4px">उत्तीर्ण होने पर राष्ट्रीय व्यवसाय प्रमाण पत्र प्रदान किया जाता है, is hereby awarded this National Trade certificate.</div>
      </div>
      <div>
        <div class="ntc-ft">
          <div style="font-size:11.5px"><div>नई दिल्ली/New Delhi</div><div style="margin-top:4px"><strong>दिनांक/Date</strong> <span class="n-v" style="display:inline-block;min-width:110px">${dgtData.issueDate}</span></div></div>
          <div style="text-align:center;font-size:10.5px;line-height:1.3">${coeSig}<div>परीक्षा नियंत्रक</div><div><strong>Controller of Examination</strong></div><div>प्रशिक्षण महानिदेशालय</div><div><strong>Directorate General of Training</strong></div></div>
        </div>
        <div style="font-size:8.5px;border-top:1px solid #cbd5e1;margin-top:8px;padding-top:4px;line-height:1.32"><strong>DGT is recognized as Awarding Body by NCVET /</strong> राष्ट्रीय व्यावसायिक शिक्षा एवं प्रशिक्षण परिषद (NCVET) द्वारा डी.जी.टी. को प्रमाणन निकाय के रूप में मान्यता प्राप्त है।<br/><em>This is a digitally signed computer generated Certificate. All contents of this certificate can be verified for authenticity by the process of online verification through scanning the QR code printed above.</em></div>
      </div>
    </div>
    <div class="cut-ln"><span>FRONT &nbsp;&nbsp;&mdash;&nbsp;&nbsp; Cut from this line and use as pocket NTC &nbsp;&nbsp;&mdash;&nbsp;&nbsp; BACK</span></div>
    <div class="p-grid">
      <div class="p-card">
        <div>
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:8.2px;margin-bottom:6px"><span>Reg. No. ${student.prnNo}</span><span>Certificate No. ${dgtData.certNo}</span></div>
          <div style="display:grid;grid-template-columns:50px 1fr 56px;gap:4px;align-items:start;text-align:center;margin-bottom:8px">
            <img src="${student.photo}" style="width:48px;height:60px;object-fit:cover;border:1px solid #bbb"/>
            <div style="font-size:7.2px;font-weight:700;line-height:1.25"><img src="emblem.png" class="emb-fix" style="height:26px;display:block;margin:0 auto 2px"/>GOVERNMENT OF INDIA<br/>MINISTRY OF SKILL DEVELOPMENT &amp; ENTREPRENEURSHIP<br/>DIRECTORATE GENERAL OF TRAINING<br/>NATIONAL TRADE CERTIFICATE</div>
            <img id="nQr2" src="" style="width:54px;height:54px;margin-left:auto"/>
          </div>
          <div class="p-r"><span>श्री/श्रीमती/कुमारी Shri/Smt/Kumari</span><span class="p-v">${student.name}</span></div>
          <div class="p-r"><span>पुत्र/पत्नी/पुत्री श्री Son/Wife/Daughter of Shri</span><span class="p-v">${student.father}</span></div>
          <div class="p-r"><span>जन्म तिथि Date of Birth</span><span class="p-v">${dgtData.dobHyphen}</span></div>
          <div class="p-r"><span>व्यवसाय का नाम Name of the Trade</span><span class="p-v">${dgtData.tradeNsqf}</span></div>
          <div class="p-r"><span>NSQF स्तर Level</span><span class="p-v" style="flex:.35;text-align:center">${student.nsqf}</span></div>
        </div>
      </div>
      <div class="p-card">
        <div>
          <div class="p-r"><span>संस्था का नाम Institute</span><span class="p-v">${dgtData.instOnly}</span></div>
          <div class="p-r"><span>पता Address</span><span class="p-v">${dgtData.realAddr}</span></div>
          <div class="p-r"><span>जिला District</span><span class="p-v">${student.district.toUpperCase()}</span></div>
          <div class="p-r"><span>राज्य State</span><span class="p-v">${student.state.toUpperCase()}</span></div>
          <div class="p-r"><span>प्रशिक्षण अवधि Training Duration</span><span class="p-v">2 Year</span></div>
          <div class="p-r"><span>प्रवेश सत्र Admission Session</span><span class="p-v">${dgtData.admSession}</span></div>
          <div class="p-r"><span>AITT उत्तीर्ण Month</span><span class="p-v">${dgtData.examMonth}</span><span>Year</span><span class="p-v">${dgtData.examYear}</span></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px;font-size:8.2px">
          <div>नई दिल्ली/New Delhi<br/><strong>दिनांक/Date</strong> <span class="p-v" style="display:inline-block;min-width:65px">${dgtData.issueDate}</span></div>
          <div style="text-align:center;line-height:1.25">${coeSig.replace('class="coe-sig"', 'style="width:76px;height:22px;display:block;margin:0 auto"')}<strong>Controller of Examination</strong><br/>Directorate General of Training</div>
        </div>
      </div>
    </div>
  </div></div>`;
  document.body.appendChild(sec);
  views.push("ntcView");

  const vp = new URLSearchParams(window.location.search).get("view");
  if (vp === "result") openResultSearch();
});
