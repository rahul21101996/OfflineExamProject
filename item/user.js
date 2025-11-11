
const username = sessionStorage.getItem("username");
document.addEventListener("DOMContentLoaded", function () {

  const cn = sessionStorage.getItem("cn");
  const cc = sessionStorage.getItem("cc");

  // Update username in relevant selectors
  const usernameSelectors = [
    "div.table-responsive-sm:nth-child(2) > table:nth-child(1) > tbody:nth-child(1) > tr:nth-child(2) > td:nth-child(4) > font:nth-child(1)",
    ".bu-title",
    "div.bc-item:nth-child(3) > div:nth-child(2)",
    "div.totalq:nth-child(2) > b:nth-child(1)",
    "#profile .table > tbody:nth-child(1) > tr:nth-child(2) > td:nth-child(2)"
  ];
  usernameSelectors.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.innerText = username;
  });

  // Update cc (candidate code) in relevant selectors
  const ccSelectors = [
    "div.table-responsive-sm:nth-child(2) > table:nth-child(1) > tbody:nth-child(1) > tr:nth-child(1) > td:nth-child(5) > font:nth-child(1)",
    "div.bc-item:nth-child(2) > div:nth-child(2)"
  ];
  ccSelectors.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.innerText = cc;
  });

  // Update cn (candidate name) in relevant selectors
  const cnSelectors = [
   ".cand-word-wrap > font:nth-child(1)",
   "div.bc-item:nth-child(1) > div:nth-child(2)",
   "#profile .table > tbody:nth-child(1) > tr:nth-child(1) > td:nth-child(2)"
  ];
  cnSelectors.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.innerText = cn;
  });
  
 // ✅ Declare username ONCE
//const username = sessionStorage.getItem("username") || "guest";

// 1. Track click on any .lnkTakeTestbtn (since form submit doesn't fire)
document.querySelectorAll('.lnkTakeTestbtn').forEach(link => {
  link.addEventListener("click", function () {
    const paperId = link.getAttribute('data-pid');
    if (paperId) {
      localStorage.setItem(`${username}_paperStatus_${paperId}`, 'incomplete');
      console.log(`Saved as incomplete: ${username}_paperStatus_${paperId}`);
    }
  });
});

// 2. On page load, update badges for marked papers
document.querySelectorAll('.lnkTakeTestbtn').forEach(link => {
  const pid = link.getAttribute('data-pid');
  const status = localStorage.getItem(`${username}_paperStatus_${pid}`);

  if (status === 'incomplete') {
    const badge = link.closest('tr')?.querySelector('span.badge');
    if (badge) {
      badge.classList.remove('text-bg-success');
      badge.classList.add('text-bg-danger');
      badge.innerText = 'Incomplete';
    }
  }
});



});



function proceed(object) {
  if (checkForExamClient(object)) {

    const cun = sessionStorage.getItem("username");
    if (!cun) {
      console.warn("⚠️ No username found in sessionStorage");
      return;
    }

    const examEventId = parseInt($(object).data("eid"), 10);
    const paperId = parseInt($(object).data("pid"), 10);
    const $object = $(object);
    const $form = $object.parent(".examform");

    fetch("item/candidateDetails.json")
      .then(res => res.json())
      .then(candidateList => {
        // ✅ Find CEID
		    console.log("✅ candidateList:", candidateList);
        const examObj = findExam(candidateList, cun, examEventId, paperId);
        if (examObj && examObj.ceid) {
          sessionStorage.setItem("ceid", examObj.ceid);
          console.log("✅ examObj stored in sessionStorage:", examObj);

          // ✅ Update href and data-lnk
          const originalLink = $object.data("lnk");
          const updatedLink = originalLink.replace(/ceid=\d+/, `ceid=${ examObj.ceid}`);
          $object.attr("href", updatedLink);
          $object.data("lnk", updatedLink); // optional if used elsewhere

          // ✅ Trigger submission
          if ($object.hasClass("typingTest")) {
            js.startTypeingTest(updatedLink);
          } else {
            $form.trigger("submit");
          }

        } else {
          console.warn("❌ CEID not found for user and event/paper ID");
        }
      })
      .catch(err => {
        console.error("❌ Failed to fetch candidateList.json:", err);
      });
  }
}


function findExam(candidates, cun, examEventId, paperId) {
  return candidates.find(c => c.cun === cun)?.exams?.find(
    e => e.eid === examEventId && e.pid === paperId
  ) || null;
}


async function fetchDataIfEts1(ceid, pid) {
  safeOpenDB().then(db => {
    const tx = db.transaction('Answers', 'readonly');
    const store = tx.objectStore('Answers');
 
    const getAllRequest = store.getAll();
 
    getAllRequest.onsuccess = async () => {
      const allRecords = getAllRequest.result;
 
      const matchingRecords = allRecords.filter(record =>
  record.cun.trim().toLowerCase() === username.trim().toLowerCase() && record.ceid.toString() === ceid.toString() && record.pid.toString() === pid.toString()
 
);
      const matchingString = JSON.stringify(matchingRecords, null, 2);
 
      fetch("item/candidateDetails.json")
        .then(res => res.json())
        .then(data => {
         
          var userData = data.find(c => c.cun === username)?.exams?.find(
              e => e.ceid == ceid && e.pid == pid
            ) || null;
 
 
          if (!userData) {
            console.warn("⚠️ User data not found in JSON.");
            return;
          }
          const key = userData.key;
          const iv = userData.iv;
         
        // Step 4: Compress, encrypt, and generate QR code
        compressEncryptAndGenerateQR(iv, key, ceid, matchingString);
 
       });
 
        };
    }).catch(err => {
    console.error("❌ DB Error:", err);
  });
}
 
function arrayBufferToBase64(arr) {
  return btoa(String.fromCharCode(...arr));
}
 
function compressTextGzip(text) {
  const encoder = new TextEncoder();
  const inputData = encoder.encode(text);
  return window.pako.gzip(inputData, { level: 9 }); // Max compression
}
 
async function compressEncryptAndGenerateQR(ivBase64, keyBase64, ceid, allDataString) {
  try {
    // Step 1: Decode base64 key and iv to ArrayBuffer
    const keyRaw = Uint8Array.from(atob(keyBase64), c => c.charCodeAt(0));
    const iv = Uint8Array.from(atob(ivBase64), c => c.charCodeAt(0));
 
    // Import the AES-GCM key
    const key = await crypto.subtle.importKey(
      "raw",
      keyRaw,
      { name: "AES-GCM" },
      false,
      ["encrypt" , "decrypt"]
    );
 
    // Step 2: Compress the input text
    const compressed = compressTextGzip(allDataString);
 
    // Step 3: Encrypt the compressed data
    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      compressed
    );
 
const base64Iv = arrayBufferToBase64(iv);
    const encryptedBytes = new Uint8Array(encrypted);
    //const base64Iv = arrayBufferToBase64(encryptedObj.iv);
    const base64Data = arrayBufferToBase64(encryptedBytes);
 
    const finalData = JSON.stringify({ ceid: ceid, iv: base64Iv, data: base64Data });
 
    //Check length and create download + QR
    const qrContainer = document.getElementById('qr-code') || document.body.appendChild(document.createElement('div'));
    const qrImageLink = document.getElementById('qrImageLink') || document.body.appendChild(document.createElement('div'));
 
    qrContainer.innerHTML = '';
    //linkContainer.innerHTML = '';
    qrImageLink.innerHTML = '';
 
    if (finalData.length > 2000) {
      qrContainer.innerText = "❌ Data too long for QR. Try a smaller string.";
      return;
    }
 
   
 
 
    //Generate QR Code
    const canvas = document.createElement('canvas');
    qrContainer.appendChild(canvas);
 
    QRCode.toCanvas(canvas, finalData,{ width: 360 }, function (err) {
      if (err) {
        console.error("QR Generation Error:", err);
        alert("❌ Failed to generate QR");
      } else {
        console.log("✅ QR code generated.");
 
        // Provide QR code image download
        const imgDataUrl = canvas.toDataURL("image/png");
        const qrDownload = document.createElement('a');
        qrDownload.href = imgDataUrl;
        qrDownload.download = 'qr-code.png';
        qrDownload.textContent = '🧾 Download QR Code Image';
        qrDownload.style.display = 'block';
        qrDownload.style.textDecoration = 'none';
        qrImageLink.appendChild(qrDownload);
      }
    });
 
  } catch (err) {
    console.error("❌ Error in compressEncryptAndGenerateQR:", err);
  }
}

function safeOpenDB() {
  let DB_NAME1 = 'ExamDB';
  const DB_VERSION1 = 2;
  const STORE_NAME1 = 'Answers';
 
  const request = indexedDB.open(DB_NAME1); // no version given
 
  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      const currentVersion = request.result.version;
      if (currentVersion < DB_VERSION1) {
        request.result.close();
        const upgradeRequest = indexedDB.open(DB_NAME1, DB_VERSION1);
        upgradeRequest.onupgradeneeded = function (event) {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME1)) {
            db.createObjectStore(STORE_NAME1, { keyPath: 'ceid' });
          }
        };
        upgradeRequest.onsuccess = () => resolve(upgradeRequest.result);
        upgradeRequest.onerror = () => reject(upgradeRequest.error);
      } else {
        resolve(request.result);
      }
    };
    request.onerror = () => reject(request.error);
  });
}