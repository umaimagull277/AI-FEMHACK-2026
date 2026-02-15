console.log("App.js loaded");

// ----------------- SIGNUP FUNCTION -----------------
function signup() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            document.getElementById("message").innerText = "Signup Successful!";
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);
        })
        .catch((error) => {
            document.getElementById("message").innerText = error.message;
        });
}

// ----------------- LOGIN FUNCTION -----------------
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            document.getElementById("message").innerText = "Login Successful!";
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);
        })
        .catch((error) => {
            document.getElementById("message").innerText = error.message;
        });
}

// ----------------- AUTH STATE CHECK -----------------
auth.onAuthStateChanged((user) => {
    if(user){
        console.log("User logged in:", user.email);
    } else {
        console.log("No user logged in");
    }
});
auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
        document.getElementById("message").innerText = "Login Successful!";
        // 🔹 Redirect after login
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    })
