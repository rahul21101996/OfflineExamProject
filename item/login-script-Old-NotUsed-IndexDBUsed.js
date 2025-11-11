// IndexedDB setup
//Opens or creates an IndexedDB database named LoginDB (version 1).
//On first time or version change (onupgradeneeded), creates a users object store with username as the primary key.
//Returns a Promise that resolves with the db object.
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("LoginDB", 1);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      db.createObjectStore("users", { keyPath: "username" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject("Failed to open IndexedDB");
  });
}

// Load JSON users into IndexedDB
//Loads a JSON file (js/users_encrypted.json) containing user data.
//Opens the LoginDB.
//Clears the users store (removes old data).
//Adds each user object from the JSON to IndexedDB using put().
//Logs successful loading.
async function loadUsersToDB() {
  const response = await fetch("js/users_encrypted.json");
  const users = await response.json();
  const db = await openDB();
  const tx = db.transaction("users", "readwrite");
  const store = tx.objectStore("users");
  await store.clear();
  users.forEach(user => {
	  store.put(user);
	  console.log("Loaded user:", user.username);
	});
  console.log("✅ Users loaded to IndexedDB");
  
  
}


async function login() {
  const inputUsername = document.getElementById("userid").value.trim();
  const inputPassword = document.getElementById("passwordStrength").value;

  const db = await openDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction("users", "readonly");
    const store = tx.objectStore("users");
    const request = store.openCursor();

    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor) {
        const user = cursor.value;
        if (user.username === inputUsername) {
          if (user.password === inputPassword) {
			  // Store user in sessionStorage (as JSON string)
				sessionStorage.setItem("username", user.username);
				
            alert("✅ Login successful!");

            resolve(true); // ✅ login success
          } else {
            alert("❌ Invalid password");
            resolve(false);
          }
        } else {
          cursor.continue();
        }
      } else {
        alert("❌ User not found");
        resolve(false);
      }
    };

    request.onerror = () => {
      alert("❌ Error accessing user data");
      reject("DB error");
    };
  });
}




// Load users when page loads
window.addEventListener("load", loadUsersToDB); //Automatically loads all users from users_encrypted.json into IndexedDB when the page loads.
