/* ---------------- TAB SWITCH ---------------- */
function showLogin() {
	document.getElementById("loginForm").style.display = "block";
	document.getElementById("registerForm").style.display = "none";

	document.getElementById("loginTab").classList.add("active");
	document.getElementById("registerTab").classList.remove("active");
	
	
	document.getElementById("regUsername").value = "";
	document.getElementById("regPassword").value = "";
	document.getElementById("regEmail").value = "";

}

function showRegister() {
	document.getElementById("loginForm").style.display = "none";
	document.getElementById("registerForm").style.display = "block";

	document.getElementById("loginTab").classList.remove("active");
	document.getElementById("registerTab").classList.add("active");
	
	
	document.getElementById("regUsername").value = "";
	document.getElementById("regPassword").value = "";
	document.getElementById("regEmail").value = "";
}


/* ---------------- LOGIN API ---------------- */
function loginUser() {
	const payload = {
		userName: document.getElementById("loginUserName").value,
		password: document.getElementById("loginPassword").value
	};

	fetch("http://localhost:8081/api/auth/login", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload)
	})
		.then(res => res.json())
		.then(data => {
			alert("Login successful!");

			console.log(data)
			console.log(data.token)
			// save JWT
			localStorage.setItem("token", data.accessToken);

			// redirect to home page or dashboard
			window.location.href = "home";
		})
		.catch(err => alert("Login failed"));
}


/* ---------------- REGISTER API ---------------- */
function registerUser() {
	const payload = {
		username: document.getElementById("regUsername").value,
		password: document.getElementById("regPassword").value,
		userEmail: document.getElementById("regEmail").value,
		roleName: document.getElementById("regRole").value
	};

	fetch("http://localhost:8081/api/auth/register", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload)
	})
		.then(res => res.json())
		.then(data => {
			alert(data.message);
			showLogin();
		})
		.catch(err => alert("Registration failed"));
}
