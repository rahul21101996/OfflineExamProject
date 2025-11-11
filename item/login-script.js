let candidateCredentials = []; // Global in-memory list

// Load users from JSON
async function loadUsers() {
  try {
    const response = await fetch("item/candidateDetails.json");
    candidateCredentials = await response.json(); // store in-memory
    console.log("✅ Users loaded", candidateCredentials);
  } catch (error) {
    console.error("❌ Failed to load users:", error);
  }
}

async function login() {
  const inputUsername = document.getElementById("userid").value.trim();
  const inputPassword = document.getElementById("passwordStrength").value;

  // Find user by username only
  const user = candidateCredentials.find(u => u.cun === inputUsername);

  if (!user) {
    alert("User not found");
    return false;
  }

  // Now check password
  if (user.cp !== inputPassword) {
    alert("Invalid password");
    return false;
  }

  // Successful login
  sessionStorage.setItem("username", user.cun);
  sessionStorage.setItem("cn", user.cn);
  sessionStorage.setItem("cc", user.cc);
  
   // ✅ Store ONLY that user's exam paper IDs
  const allowedPaperIds = user.exams.map(e => String(e.pid)); // pid is paperId
  sessionStorage.setItem("examsAllocated", JSON.stringify(allowedPaperIds));


  //alert("✅ Login successful!");
  return true;
}

fetch("logs/client-ip.json")

  .then(response => {

    if (!response.ok) {

      throw new Error(`HTTP error! Status: ${response.status}`);

    }

    return response.json();

  })

  .then(data => {

    if (!data.ip) {

      console.warn("⚠️ IP field not found in JSON.");

      return;

    }
 
    // ✅ Store IP globally in window object

    window.lip = data.ip;
	sessionStorage.setItem("lip", data.ip);
 
    console.log("✅ Loaded IP Address:", window.lip);

  })

  .catch(err => {

    console.error("❌ Failed to load IP JSON:", err.message);

  });
 
 


// Load users on page load
window.addEventListener("load", loadUsers);

