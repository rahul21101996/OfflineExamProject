const DB_NAME = 'ExamDB';
const DB_VERSION = 2;
const STORE_NAME = 'Answers';

function formatIST(date) {
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
   // hour: '2-digit',
   // minute: '2-digit',
    hour12: false
  });
}

function checkAndReplaceActivePapers(eventId) {
  openDB().then(db => {
    const tx = db.transaction('Answers', 'readonly');
    const store = tx.objectStore('Answers');
    const getAllReq = store.getAll();

    getAllReq.onsuccess = () => {
      const allData = getAllReq.result;

      const completedPapers = allData.filter(d =>
        d.eid == eventId && d.ets && d.ed && d.cun === sessionStorage.getItem("username")
      );

      if (completedPapers.length === 0) return;

      const allLinks = document.querySelectorAll('.lnkTakeTestbtn');

      // Create the history container ONCE
      const testHistoryBox = document.createElement('div');
      testHistoryBox.className = 'box';
      testHistoryBox.innerHTML = `
        <div class="box-body table-responsive-sm">
          <table class="table table-bordered table-complex table table-striped table-responsive">
            <thead>
              <tr><th colspan="3" class="text-left">TEST HISTORY</th></tr>
              <tr>
                <td class="text-left">Category</td>
                <td class="text-center">Attempted On</td>
                <td class="text-center">Action</td>
              </tr>
            </thead>
            <tbody id="testHistoryBody"></tbody>
          </table>
        </div>
      `;

      let historyAppended = false;

      completedPapers.forEach(paperData => {
        const { eid, pid, ceid, ed } = paperData;
        const attemptDate = formatIST(new Date(ed));

        allLinks.forEach(link => {
          const examEventID = link.getAttribute('data-eid');
          const paperID = link.getAttribute('data-pid');
          if (examEventID != eid || paperID != pid) return;

          const tr = link.closest('tr');
          if (!tr) return;

          // Extract category title (clean span badges)
          const categoryCell = tr.querySelector('td.text-left');
          const clone = categoryCell.cloneNode(true);
          clone.querySelectorAll('span').forEach(span => span.remove());
          const category = clone.innerText.trim();

          // Create new row for history table
          const newRow = document.createElement('tr');
          newRow.innerHTML = `
            <td class="text-left">${category}</td>
            <td class="text-center">${attemptDate}</td>
            <td class="text-center">
              <a class="btn btn-warning btn-sm" onclick="openQRPopup('examEventID=${eid}&paperID=${pid}&attemptNo=1&ceid=${ceid}')">
                        &nbsp;&nbsp;&nbsp;Details&nbsp;&nbsp;&nbsp;
                      </a>
            </td>
 
             <!-- Modal Popup -->
			<div id="qrModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000;">
			  <div style="background:white; width:90%; max-width:600px; height:80%; margin:5% auto; padding:0; position:relative; border-radius:8px; overflow:hidden;">
				<!-- Close Button -->
				<button onclick="closeQRPopup()" style="position:absolute; top:10px; right:15px; background:none; border:none; font-size:24px; cursor:pointer;">&times;</button>
			   
				<!-- Load QR.html inside iframe -->
			  <iframe id="qrIframe" style="width:100%; height:100%; border:none;"></iframe>
			  </div>
			</div>
          `;

          // Append to test history section
          if (!historyAppended) {
            const lastBox = document.querySelectorAll('.box');
            const lastOne = lastBox[lastBox.length - 1];
            lastOne.insertAdjacentElement('afterend', testHistoryBox);
            historyAppended = true;
          }

          document.querySelector('#testHistoryBody').appendChild(newRow);

          // Remove the paper row from original table
          tr.remove();
        });
      });
    };

    getAllReq.onerror = () => {
      console.error("❌ Failed to fetch from IndexedDB");
    };
  });
}



// ✅ Ensure DB function is available
function openDB() {
  const request = indexedDB.open(DB_NAME); // no version given

  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      const currentVersion = request.result.version;
      if (currentVersion < DB_VERSION) {
        request.result.close();
        const upgradeRequest = indexedDB.open(DB_NAME, DB_VERSION);
        upgradeRequest.onupgradeneeded = function (event) {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'ceid' });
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

function openQRPopup(queryString) {
 
   const iframe = document.getElementById("qrIframe");
  iframe.src = "QR.html?" + queryString;
 
  // Show the modal
  document.getElementById("qrModal").style.display = "block";
}
 
function closeQRPopup() {
document.getElementById("qrModal").style.display = "none";
document.getElementById("qrIframe").src = "";
}

// ✅ Run when DOM is ready
//document.addEventListener("DOMContentLoaded", checkAndReplaceActivePapers);

document.addEventListener("DOMContentLoaded", () => {
  checkAndReplaceActivePapers($("#lnkTakeTest")[0].getAttribute('data-eid'));
});
//need to get the login user and event for filter the data of all the papers

