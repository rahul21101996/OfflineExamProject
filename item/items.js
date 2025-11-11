// ✅ Existing Code — DO NOT MODIFY
const targetCeid = parseInt(sessionStorage.getItem("ceid"), 10);
const targetCun = sessionStorage.getItem("username");

window.store = new SessionStore();

// ✅ IndexedDB Setup
const DB_NAME = 'ExamDB';
const DB_VERSION = 2;
const STORE_NAME = 'Answers';
//const SAVE_URL = `http://${sessionStorage.getItem("lip")}:3000/save`;  // your server endpoint
const SAVE_URL = 'http://localhost:8081/OES-CLIENTWeb/preCheck/saveAnswer';  // your server endpoint

// ✅ Your Original Function
function extractItems(data, ceid, cun) {
  const match = data.find(entry => entry.ceid === ceid && entry.cun === cun);
  if (!match) return [];

  return match.items.map(item => ({
    isq: item.sn,
    iid: item.iid
  }));
}

function safeOpenDB() {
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


function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = function (event) {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'ceid' });
        console.log("✅ Created object store: Answers");
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}


function openDB1_not_used() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = function (event) {
      const db = event.target.result;

      // ✅ Create store if it doesn't exist
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'ceid' }); // ✅ FIXED keyPath
        console.log("✅ Object store 'Answers' created");
      }
    };

    request.onsuccess = function () {
      const db = request.result;
      console.log("✅ DB Opened. Stores:", db.objectStoreNames);
      resolve(db);
    };

    request.onerror = function () {
      reject(request.error);
    };
  });
}

// ✅ Save entire candidate data to IndexedDB
/*function storeCandidateInDB(candidateObj) {
  return openDB().then(db => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(candidateObj);
    return tx.complete;
  });
}*/

// ✅ Update only the answer inside IndexedDB
/*function updateAnswerInDB(ceid, answerObj) {
  return openDB().then(db => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(ceid);

    getReq.onsuccess = () => {
      const data = getReq.result;
      if (!data) {
        console.warn("⚠️ No data found for CEID:", ceid);
        return;
      }

      const iid = answerObj.iid;
      const item = data.items.find(i => i.iid === iid);
      if (item) {
        item.answer = answerObj; // ✅ nested answer object
        store.put(data);
        console.log(`✅ Updated answer for iid ${iid}`);
      } else {
        console.warn(`❌ No item found with iid ${iid}`);
      }
    };

    getReq.onerror = () => {
      console.error("❌ Failed to fetch candidate data:", getReq.error);
    };
  });
}*/


//This function to update the status of first question as visited when exam page load
function updateItemStatus(ceid, iid, status) {
  const req = indexedDB.open('ExamDB');

  req.onsuccess = () => {
    const db = req.result;
    const tx = db.transaction('Answers', 'readwrite');
    const storeDB = tx.objectStore('Answers');

    const getReq = storeDB.get(ceid);

    getReq.onsuccess = () => {
      const data = getReq.result;
      if (!data || !Array.isArray(data.sec)) {
        console.warn("❌ CEID not found or invalid format for:", ceid);
        return;
      }

      let itemUpdated = false;

      // Loop through sections to find the item
      data.sec.forEach(section => {
        const item = section.items.find(i => i.iid === iid);
        if (item) {
          item.is = status;
          itemUpdated = true;
          console.log(`✅ Updated iid ${iid} in section ${section.sid} to status ${status}`);
        }
      });

      if (itemUpdated) {
        storeDB.put(data);  // Save back the updated object
      } else {
        console.warn(`❌ Item with iid ${iid} not found in any section`);
      }
    };

    getReq.onerror = () => {
      console.error("❌ Error retrieving data from DB:", getReq.error);
    };
  };

  req.onerror = () => {
    console.error("❌ Failed to open DB:", req.error);
  };
}



// ✅ Load JSON and store to memory + IndexedDB
/*fetch("item/candidateItems.json")
  .then(response => response.json())
  .then(data => {
    const matched = data.find(entry => entry.ceid === targetCeid && entry.cun === targetCun);
    if (!matched) {
      console.warn("⚠️ No matching candidate data found.");
      return;
    }

    // 🔁 Store items in in-memory session store (full item object)
    matched.items.forEach(item => {
      store.set(item.sn, {
        iid: item.iid,
        sn: item.sn,
        itemStatus: item.itemStatus ?? 0,
        dt: item.dt || null
      });
    });

    console.log("✅ Filtered & Stored Items:", matched.items);

    // ✅ Store entire object in IndexedDB
    return storeCandidateInDB(matched);
  })
  .catch(err => {
    console.error("❌ Failed to load JSON:", err);
  });*/

  function loadFromJSON_IfNotInDB(targetCeid, targetCun) {
  safeOpenDB().then(db => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(targetCeid);

    getReq.onsuccess = function () {
      const result = getReq.result;
      if (result) {
        console.log("✅ Already in IndexedDB.");
        return;
      }

      fetch("item/candidateItems.json")
        .then(res => res.json())
        .then(data => {
          const userData = data.find(d => d.ceid === targetCeid && d.cun === targetCun);
          if (!userData) {
            console.warn("⚠️ User data not found in JSON.");
            return;
          }

          const writeTx = db.transaction(STORE_NAME, 'readwrite');
          const writeStore = writeTx.objectStore(STORE_NAME);
          writeStore.put(userData);
          console.log("✅ Data saved to IndexedDB.");
        });
    };
  }).catch(err => {
    console.error("❌ DB Error:", err);
  });
}
/*async function loadFromJSON_IfNotInDB(targetCeid, targetCun) {

  // 1️⃣ Try Backup First
  const backupData = await window.backupAPI.load(targetCeid);

  // 2️⃣ Check IndexedDB
  const existingData = await getFromIndexedDB(targetCeid);

  // ✅ Case A: IndexedDB already has data → no restore needed
  if (existingData) {
    console.log("✅ Data already exists in IndexedDB. Skipping restore.");
    return;
  }

  // ✅ Case B: Backup exists & IndexedDB missing → Restore
  if (!existingData && backupData) {
    console.log("🔄 Restoring IndexedDB from Backup JSON...");
    await saveToIndexedDB(backupData);
    return;
  }

  // ✅ Case C: First Login → Load from default JSON file
  console.log("📥 First login → Loading from default JSON...");
  const json = await fetch("item/candidateItems.json").then(r => r.json());
  const userData = json.find(d => d.ceid === targetCeid && d.cun === targetCun);

  if (!userData) {
    console.warn("⚠️ No default JSON data found for user.");
    return;
  }

  // Save into IndexedDB + Backup
  await saveToIndexedDB(userData);
  window.backupAPI.save(targetCeid, userData);
  console.log("✅ Data saved to IndexedDB + Backup created.");
}*/


function getFromIndexedDB(ceid) {
  return safeOpenDB().then(db => {
    return new Promise(resolve => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(ceid);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  });
}

function saveToIndexedDB(userData) {
  return safeOpenDB().then(db => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(userData);
  });
}


/*function loadIntoSessionStore(targetCeid, targetCun) {
  //window.store = new SessionStore(); // define globally if needed

  safeOpenDB().then(db => {
    const tx = db.transaction('Answers', 'readonly');
    const storeDB = tx.objectStore('Answers');
    const getReq = storeDB.get(targetCeid);

    getReq.onsuccess = function () {
      const result = getReq.result;
      if (result) {
        console.log("Loaded from IndexedDB.");
        result.items.forEach(item => {
          store.set(item.sn, {
            iid: item.iid,
            sn: item.sn,
            ceid: result.ceid,
            is: item.is ?? 0,
            dt: item.dt || null
          });
        });
        return;
      }

      // Fallback to JSON
      fetch("item/candidateItems.json")
        .then(res => res.json())
        .then(data => {
          const userData = data.find(d => d.ceid === targetCeid && d.cun === targetCun);
          if (!userData) {
            console.warn("⚠️ User data not found in JSON.");
            return;
          }

          userData.items.forEach(item => {
            store.set(item.sn, {
              iid: item.iid,
              sn: item.sn,
              ceid: userData.ceid,
              is: item.is ?? 0,
              dt: item.dt || null
            });
          });

          console.log("Loaded from JSON into SessionStore.");
        });
    };
  });
}*/

/*function loadIntoSessionStore(targetCeid, targetCun) {
  window.store = new SessionStore(); // Create global store if not exists

  safeOpenDB().then(db => {
    const tx = db.transaction('Answers', 'readonly');
    const storeDB = tx.objectStore('Answers');
    const getReq = storeDB.get(targetCeid);

    getReq.onsuccess = function () {
      const result = getReq.result;
      if (result && Array.isArray(result.sec)) {
        console.log("✅ Loaded from IndexedDB.");
        result.sec.forEach(section => {
          const sid = section.sid;
          section.items.forEach(item => {
            store.set(sid, item.sn, {
              iid: item.iid,
              sn: item.sn,
              ceid: result.ceid,
              sid: sid,
              is: item.is ?? 0,
              dt: item.dt || null
            });
          });
        });
        return;
      }

      // Fallback to JSON
      fetch("item/candidateItems.json")
        .then(res => res.json())
        .then(data => {
          const userData = data.find(d => d.ceid === targetCeid && d.cun === targetCun);
          if (!userData || !Array.isArray(userData.sec)) {
            console.warn("⚠️ User data not found in JSON.");
            return;
          }

          userData.sec.forEach(section => {
            const sid = section.sid;
            section.items.forEach(item => {
              store.set(sid, item.sn, {
                iid: item.iid,
                sn: item.sn,
                ceid: userData.ceid,
                sid: sid,
                is: item.is ?? 0,
                dt: item.dt || null
              });
            });
          });

          console.log("✅ Loaded from JSON into SessionStore.");
        });
    };
  });
}*/
function loadIntoSessionStore(targetCeid, targetCun) {
  window.store = new SessionStore();  // Create/reset global store

  safeOpenDB().then(db => {
    const tx = db.transaction('Answers', 'readonly');
    const storeDB = tx.objectStore('Answers');
    const getReq = storeDB.get(targetCeid);

    getReq.onsuccess = function () {
      const result = getReq.result;

      if (result && Array.isArray(result.sec)) {
        console.log("✅ Loaded from IndexedDB.");

        result.sec.forEach(section => {
          const sid = section.sid;

          section.items.forEach(item => {
            // Store Main Item
            store.setMainItem(sid, item.sn, item.iid, {
              iid: item.iid,
              sn: item.sn,
              ceid: result.ceid,
              sid: sid,
              is: item.is ?? 0,
              dt: item.dt || null,
              hassubitem: Array.isArray(item.sitems),
              review:item.review || 0
            });

            // If sub-items exist
            if (Array.isArray(item.sitems)) {
              item.sitems.forEach(sub => {
                store.setSubItem(sid, item.iid, sub.suid, sub.sn, {
                  suid: sub.suid,
                  sn: sub.sn,
                  parentIid: item.iid,
                  ceid: result.ceid,
                  sid: sid,
                  is: sub.is ?? 0,
                  dt: sub.dt || null,
                  review:item.review || 0
                });
              });
            }
          });
        });

        console.log("✅ Loaded main and sub-items into SessionStore from IndexedDB.");
        return;
      }

      // Fallback to JSON if IndexedDB missing
      fetch("item/candidateItems.json")
        .then(res => res.json())
        .then(data => {
          const userData = data.find(d => d.ceid === targetCeid && d.cun === targetCun);
          if (!userData || !Array.isArray(userData.sec)) {
            console.warn("⚠️ User data not found in JSON.");
            return;
          }

          userData.sec.forEach(section => {
            const sid = section.sid;

            section.items.forEach(item => {
              store.setMainItem(sid, item.sn, item.iid, {
                iid: item.iid,
                sn: item.sn,
                ceid: userData.ceid,
                sid: sid,
                is: item.is ?? 0,
                dt: item.dt || null
              });

              if (Array.isArray(item.sitems)) {
                item.sitems.forEach(sub => {
                  store.setSubItem(sid, item.iid, sub.suid, sub.sn, {
                    suid: sub.suid,
                    sn: sub.sn,
                    parentIid: item.iid,
                    ceid: userData.ceid,
                    sid: sid,
                    is: sub.is ?? 0,
                    dt: sub.dt || null
                  });
                });
              }
            });
          });

          console.log("✅ Loaded main and sub-items into SessionStore from JSON.");
        });
    };
  });
}



// Helper: Read all candidate records from Answers store
function getAllCandidatesFromDB() {
  return openDB().then(db => {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getAllReq = store.getAll();

      getAllReq.onsuccess = () => resolve(getAllReq.result);
      getAllReq.onerror = () => reject(getAllReq.error);
    });
  });
}

// Helper: Send a single candidate record to server
function sendCandidateToServer(candidate) {
  const ceid = candidate.ceid;
  const filename = `${candidate.cun}_${ceid}`;
  const jsonPayload = {
    filename,
    content: JSON.stringify(candidate)
  };

  return fetch(SAVE_URL, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(jsonPayload)
  })
    .then(res => res.json())
    .then(data => console.log(`✅ Sent: ${filename}`, data))
    .catch(err => console.error(`❌ Failed to send: ${filename}`, err));
}

// Main runner: read from DB and send to server
// === Main Runner ===
async function sendAllCandidatesFromIndexedDBtoServer() {
  try {
    const candidates = await getAllCandidatesFromDB();

    if (!candidates || candidates.length === 0) {
      console.warn("⚠️ No candidates found in IndexedDB.");
      return;
    }

    for (const candidate of candidates) {
      const partialData = extractAnsweredItems(candidate);
      if (!partialData) {
        console.log(`ℹ No new answered items for ${candidate.cun}`);
        continue;
      }

      const success = await sendCandidateToServerDB(partialData);
      if (success) {
        // ✅ Mark answered items as synced
       candidate.sec.forEach(sec => {
          sec.items.forEach(item => {

            let isAnswered = false;

            // ✅ Normal MCQ / SA / etc
            if ((item.opt && item.opt.length > 0) ||
                (item.typedText && item.typedText.trim() !== "")) {
              isAnswered = true;
            }

            // ✅ MP type → Check subitems
            if (item.it === 'MP' && item.sitems && item.sitems.length > 0) {
              const anySubAnswered = item.sitems.some(s =>
                (s.opt && s.opt.length > 0) ||
                (s.typedText && s.typedText.trim() !== "")
              );
              if (anySubAnswered) isAnswered = true;
            }

            // ✅ Mark only MAIN item as synced (MP rule)
            if (isAnswered) item.sync = true;

            // ❌ Do NOT sync subitems for MP
            if (item.it !== 'MP' && item.sitems) {
              item.sitems.forEach(s => {
                const subAnswered =
                  (s.opt && s.opt.length > 0) ||
                  (s.typedText && s.typedText.trim() !== "");
                if (subAnswered) s.sync = true;
              });
            }
          });
        });


        await updateCandidateInDB(candidate);
        console.log(`✅ Sync flag updated for ${candidate.cun}`);
      }
    }
  } catch (err) {
    console.error("❌ Error reading candidates from DB:", err);
  }
}

// === Send candidate data to server ===
function sendCandidateToServerDB(candidate) {
  const ceid = candidate.ceid;
  const filename = `${candidate.cun}_${ceid}`;
  const jsonPayload = {
    filename,
    content: JSON.stringify(candidate)
  };

  return fetch(SAVE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jsonPayload)
  })
    .then(async res => {
      const data = await res.json();

      if (res.ok && data.status === "success") {
        console.log(`✅ Sent partial data for: ${filename}`, data);
        return true; // only true on success
      } else {
        console.error(`❌ Server error for: ${filename}`, data);
        return false; // mark as failure
      }
    })
    .catch(err => {
      console.error(`❌ Failed to send: ${filename}`, err);
      return false;
    });
}


// === Update candidate record in IndexedDB ===
async function updateCandidateInDB(updatedCandidate) {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);

    const getReq = store.get(updatedCandidate.ceid);
    getReq.onsuccess = () => {
      const existing = getReq.result;

      if (!existing) {
        store.put(updatedCandidate);
        return resolve(true);
      }

      const merged = mergeCandidateData(existing, updatedCandidate);
      const putReq = store.put(merged);

      putReq.onsuccess = () => resolve(true);
      putReq.onerror = () => reject(putReq.error);
    };

    getReq.onerror = () => reject(getReq.error);
  });
}

// === Merge candidate data ===
function mergeCandidateData(existing, updated) {
  const merged = structuredClone(existing);

  updated.sec.forEach(uSec => {
    const eSec = merged.sec.find(s => s.sid === uSec.sid);
    if (!eSec) return;

    uSec.items.forEach(uItem => {
      const eItem = eSec.items.find(i => i.iid === uItem.iid);
      if (!eItem) return;

      if (uItem.sync) eItem.sync = true;
      if (uItem.opt) eItem.opt = uItem.opt;
      if (uItem.typedText) eItem.typedText = uItem.typedText;
      if (uItem.dt) eItem.dt = uItem.dt;

    if (uItem.sitems && uItem.sitems.length > 0 && uItem.it !== "MP") {
   
        eItem.sitems = eItem.sitems || [];
        uItem.sitems.forEach(uSub => {
          const eSub = eItem.sitems.find(s => s.suid === uSub.suid);
          if (eSub) {
            if (uSub.sync) eSub.sync = true;
            if (uSub.opt) eSub.opt = uSub.opt;
            if (uSub.typedText) eSub.typedText = uSub.typedText;
            if (uSub.dt) eSub.dt = uSub.dt;
          } else {
            eItem.sitems.push(uSub);
          }
        });
      }
    });
  });

  return merged;
}

// === Extract only unsynced answered items ===
function extractAnsweredItems(candidate) {
  const filteredCandidate = structuredClone(candidate);

  filteredCandidate.sec = filteredCandidate.sec
    .map(section => {
      const answeredItems = section.items
        .map(item => {
          const clonedItem = structuredClone(item);

          const isAnswered =
            (clonedItem.opt && clonedItem.opt.length > 0) ||
             (clonedItem.typedText && clonedItem.typedText.trim() !== "");

          let hasAnsweredSubItems = false;

          if (clonedItem.sitems && Array.isArray(clonedItem.sitems)) {
            const answeredSubItems = clonedItem.sitems.filter(
              s =>
                ((s.opt && s.opt.length > 0) ||
                  (s.typedText && s.typedText.trim() !== "")) &&
                !s.sync
            );
            hasAnsweredSubItems = answeredSubItems.length > 0;

            if (hasAnsweredSubItems) {
              clonedItem.sitems = answeredSubItems;
            } else {
              delete clonedItem.sitems;
            }
          }

          if ((isAnswered || hasAnsweredSubItems) && !clonedItem.sync) {
            return clonedItem;
          }
          return null;
        })
        .filter(Boolean);

      return answeredItems.length > 0
        ? { ...section, items: answeredItems }
        : null;
    })
    .filter(Boolean);

  return filteredCandidate.sec.length > 0 ? filteredCandidate : null;
}

// === Run sync every 12 seconds (test) ===
setInterval(sendAllCandidatesFromIndexedDBtoServer, 1200000);

// 🔁 Optional: trigger once immediately
//sendAllCandidatesFromIndexedDB();

/*
✅ Later when user saves answer, just call this:
updateAnswerInDB(targetCeid, {
  iid: 2392,
  options: ["7625"],
  timestamp: "2025-07-02 17:49:06",
  itemType: "MCSC"
});
*/

/*
// Sample navigation with session store
const node = store.getNode(3);
console.log("Current:", node.value);
console.log("Previous:", node.prev?.value);
console.log("Next:", node.next?.value);

// Save an answer temporarily in memory
node.value.answer = "Option A";
*/

// Get first question to navigate based on priority
function getFirstNavigableItemIDFromStore(currentSectionID) {
  //const storeItems = window.parent.store.toArray(currentSectionID);
  const storeItems = window.parent.store.getMainItemsBySid(currentSectionID);

  const priorityStatuses = [1, 4, 0, 6];

  for (let statusCode of priorityStatuses) {
    const match = storeItems.find(item => item.is === statusCode);
    if (match) return match.iid;
  }

  return storeItems.length > 0 ? storeItems.find(item => item.sn === 1).iid : null;
}


function getLastVisitedSectionID() {
  const mapEntries = window.parent.store.map;

  if (!mapEntries || mapEntries.size === 0) {
    console.warn("⚠️ No items found in SessionStore map.");
    return null;
  }

  const allItems = [];

  // Extract all question items from the map
  for (const [key, sessionNode] of mapEntries.entries()) {
    if (sessionNode && sessionNode.value) {
      allItems.push(sessionNode.value);
    }
  }

  // Look for last visited question (status === 1)
  const lastVisited = allItems.find(item => item.is === 1);

  if (lastVisited) {
    console.log("🔍 Last visited question found in section:", lastVisited.sid);
    return lastVisited.sid;
  }

  // Fallback: First available section
  const firstItem = allItems[0];
  console.warn("⚠️ No last visited question found, defaulting to first section.");
  return firstItem ? firstItem.sid : null;
}


/*function updatePaletteButtonClassesFromSessionStore() {
  const storeItems = window.parent.store.toArray();

  const statusToClassMap = {
    0: "btn-noStatus",   // NoStatus
    1: "btn-red",        // NotAnswered
    3: "btn-greener",    // Answered
    4: "btn-dblue",      // PartiallyAnswered
    6: "btn-red"         // Skipped
  };

  const statusToAttrMap = {
    0: "nostatus",
    1: "noans",
    3: "ans",
    4: "parans",
    6: "noans"
  };

  storeItems.forEach(item => {
    const btn = document.querySelector(`#lnk${item.iid}`);
    if (!btn) return;

    // ✅ Remove any previous status classes
    btn.classList.remove("btn-noStatus", "btn-red", "btn-greener", "btn-dblue");

    // ✅ Add the new class based on itemStatus
    const newClass = statusToClassMap[item.is] || "btn-noStatus";
    btn.classList.add(newClass);

    // ✅ Update data-status attribute as well
    const newAttr = statusToAttrMap[item.is] || "nostatus";
    btn.setAttribute("data-status", newAttr);
  });
}

function updateStatusCountersFromStore() {
  const storeItems = window.parent.store.toArray();
  const counts = { ans: 0, noans: 0, nostatus: 0, parans: 0 };

  storeItems.forEach(item => {
    switch (item.itemStatus) {
      case 0: counts.nostatus++; break;
      case 1: counts.noans++; break;
      case 3: counts.ans++; break;
      case 4: counts.parans++; break;
      case 6: counts.noans++; break;
    }
  });

  document.getElementById("Cntans").innerText = counts.ans;
  document.getElementById("CntNans").innerText = counts.noans;
  document.getElementById("Cntntvisited").innerText = counts.nostatus;
  document.getElementById("CntPattempt").innerText = counts.parans;
}*/

function updatePaletteButtonClassesFromSessionStore(sectionID) {
 //const storeItems = window.parent.store.toArray(sectionID); // Get only current section items
 const storeItems = window.parent.store.getMainItemsBySid(sectionID); // Get only current section main items
 
   const statusToClassMap = {
    0: "btn-noStatus",
    1: "btn-red",
    3: "btn-greener",
    4: "btn-dblue",
    6: "btn-red"
  };

  const statusToAttrMap = {
    0: "nostatus",
    1: "noans",
    3: "ans",
    4: "parans",
    6: "noans"
  };

  storeItems.forEach(item => {
    const btn = document.querySelector(`#lnk${item.iid}`);
    if (!btn) return;

    // Only update if this item belongs to this section
    if (btn.dataset.section == sectionID) {
      btn.classList.remove("btn-noStatus", "btn-red", "btn-greener", "btn-dblue");
      const newClass = statusToClassMap[item.is] || "btn-noStatus";
      btn.classList.add(newClass);
      if(item.review===1)  btn.classList.add("forreview");
      const newAttr = statusToAttrMap[item.is] || "nostatus";
      btn.setAttribute("data-status", newAttr);
    }
  });
}

function updateCMPSMQTPaletteButtonClasses(sItems) {
  const statusToClassMap = {
    0: "btn-red", // CMPSMQT-sub items only
    1: "btn-red",
    3: "btn-greener",
    4: "btn-dblue",
    6: "btn-red"
  };

  const statusToAttrMap = {
    0: "nostatus",
    1: "noans",
    3: "ans",
    4: "parans",
    6: "noans"
  };

  sItems.forEach(item => {
	  const iframeDoc = $('#QuestionContainer').get(0).contentDocument;
	
	  if (!iframeDoc) {
	    console.warn("iframe not ready or inaccessible");
	    return;
	  }
	
	  const btn = iframeDoc.getElementById(`Sublnk${item.suid}`);
	
	  if (!btn) {
	    console.warn(`Button not found: Sublnk${item.suid}`);
	    return;
	  }
	
	  // Remove old classes
	  btn.classList.remove("btn-noStatus", "btn-red", "btn-greener", "btn-dblue");
	
	  // Add new class
	  const newClass = statusToClassMap[item.is] || "btn-red";
	  btn.classList.add(newClass);
	
	  // Set new attribute
	  const newAttr = statusToAttrMap[item.is] || "nostatus";
	  btn.setAttribute("data-status", newAttr);
	});
}

function updateStatusCountersFromStore(sectionID) {
  const storeItems = window.parent.store.toArray(sectionID);
  const counts = { ans: 0, noans: 0, nostatus: 0, parans: 0 };

  storeItems.forEach(item => {
    switch (item.is) {
      case 0: counts.nostatus++; break;
      case 1: counts.noans++; break;
      case 3: counts.ans++; break;
      case 4: counts.parans++; break;
      case 6: counts.noans++; break;
    }
  });

  document.getElementById("Cntans").innerText = counts.ans;
  document.getElementById("CntNans").innerText = counts.noans;
  document.getElementById("Cntntvisited").innerText = counts.nostatus;
  document.getElementById("CntPattempt").innerText = counts.parans;
}


function updatePaletteLinksForAllSections() {
  // Iterate over all defined sections
  $('a[id^=secNM]').each(function () {
    const sectionID = $(this).data('id');

    if (!sectionID) {
      console.warn("⚠️ Section ID missing on section link.");
      return;
    }

    // Update all links belonging to this section
    $(`a[id^=lnk][data-section="${sectionID}"]`).each(function () {
      const $el = $(this);
      const itemSqNo = parseInt($el.text().trim(), 10);

      if (isNaN(itemSqNo)) {
        console.warn(`⚠️ Invalid serial number for section ${sectionID} on link:`, $el.text());
        return;
      }

      const node = window.parent.store.getNodeByMain(sectionID, itemSqNo);



      // Replace with your actual QID value
      const targetQid = node.value.iid;

      // Find the anchor tag using data-qid
      const $targetLink = $(`a[data-qid="${targetQid}"]`);

      // Now extract the attributes
      const qid = $(this).data('qid');         // Gets data-qid
      const type = $(this).data('type');       // Gets data-type
      const subcnt = $(this).data('subcnt');   // Gets data-subcnt
      const cls = $(this).attr('class');       // Gets class attribute
      const link = $(this).attr('id');


      if (node && node.value && node.value.iid) {
        $el.removeData('qid');
        $el.removeData('type');
        $el.removeData('subcnt');
        $el.attr('data-qid', node.value.iid);
        $el.attr('id', 'lnk' + node.value.iid);
        $el.attr('data-type', $targetLink.data('type'));
        $el.attr('data-subcnt', $targetLink.data('subcnt'));
        $el.attr('class', $targetLink.attr('class'));

      
      } else {
        console.warn(`⚠️ Node not found for section ${sectionID} SN ${itemSqNo}`);
      }

      $targetLink.removeData('qid');
      $targetLink.removeData('type');
      $targetLink.removeData('subcnt');
      $targetLink.attr('data-qid', qid);
      $targetLink.attr('id',  link);
      $targetLink.attr('data-type', type);
      $targetLink.attr('data-subcnt', subcnt);
      $targetLink.attr('class',cls);


    });
  });
}

function getNextMainNode(sectionID, currentIid) {
  const map = window.parent.store.map;
  const entries = Array.from(map.entries());

  let foundCurrent = false;

  for (const [key, node] of entries) {
    if (node.value.sid !== sectionID) continue;

    const isMain = (key.match(/_/g) || []).length === 1;

    if (foundCurrent && isMain) {
      return node; // ✅ Next main node found
    }

    if (node.value.iid === currentIid && isMain) {
      foundCurrent = true;
    }
  }

  return null;
}



/*loadFromJSON_IfNotInDB(targetCeid, targetCun).then(() => {
  loadIntoSessionStore(targetCeid, targetCun);
});*/

loadFromJSON_IfNotInDB(targetCeid, targetCun);
loadIntoSessionStore(targetCeid, targetCun);

//window.updateAnswerInDB = updateAnswerInDB;
window.openDB = openDB; // optional
