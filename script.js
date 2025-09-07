//javascript for the ham menu
document.addEventListener("DOMContentLoaded", () => {
  const hamMenu = document.querySelector(".ham-menu");
  const offScreenMenu = document.querySelector(".off-screen-menu");
  hamMenu.addEventListener("click", () => {
    hamMenu.classList.toggle("active");
    offScreenMenu.classList.toggle("active");
  });
});

// codes for the login page
document.addEventListener("DOMContentLoaded", () => {
  const logInBtns = document.querySelectorAll(".log-in-button");
  const loginPage = document.querySelector(".login-page-display");
  const closeLogIn = document.querySelector(".icon-close");
   const closeFp = document.querySelector(".fp-close");
  const signupPage = document.querySelector(".signup-page-display");
  const forgotPs = document.querySelector(".forgot-password-display");
  const fp = document.querySelector('.fp-js');
  logInBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      loginPage.classList.add("display");
      signupPage.classList.remove("display");
    });
  });
  closeLogIn.addEventListener("click", () => {
    loginPage.classList.remove("display");
  });
    closeFp.addEventListener("click", () => {
    forgotPs.classList.remove("display");
  });
  fp.addEventListener("click", () => {
    forgotPs.classList.add("display");
    loginPage.classList.remove("display");
  })
});

// codes for the signup page
document.addEventListener("DOMContentLoaded", () => {  //domcontentLoaded is to ensure the html is loaded first before the script is loaded
  const signUpLink = document.querySelector(".signup-link");
  const signupPage = document.querySelector(".signup-page-display");
  const loginPage = document.querySelector(".login-page-display");
  const closeSignUp = document.querySelector(".signup-close");
  signUpLink.addEventListener("click", () => {
    signupPage.classList.add("display");
    loginPage.classList.remove("display");
  });

  closeSignUp.addEventListener("click", () => {
    signupPage.classList.remove("display");
  });

  const signUpBtns = document.querySelectorAll(".sign-up-button");
  signUpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      signupPage.classList.add("display");
      loginPage.classList.remove("display");
    });
  });

  const logInLink = document.querySelector(".login-link");
  logInLink.addEventListener("click", () => {
    loginPage.classList.add("display");
    signupPage.classList.remove("display");
  }); 

  const linkToSignUp = document.querySelectorAll(".link-to-signup-button");
  linkToSignUp.forEach((link) => {
    link.addEventListener("click", () => {
      signupPage.classList.add("display");
    });
  });// this works for when the loginlink on the signup page is clicked
});


// codes for the login and signup submit button

// Save user info on signup
document.addEventListener("DOMContentLoaded", () =>{
document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('signupUsername').value;
    console.log(username);
  const useremail = document.getElementById('signupUseremail').value;
   console.log(useremail);
  const password = document.getElementById('signupPassword').value;

  // Save as an object (converted to JSON string)
  const userData = {
    username: username,
    password: password
  };

  localStorage.setItem(useremail, JSON.stringify(userData));

  alert("Signup successful!");
  console.log("signup successful");
});

// Check user info on login
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('signupUsername').value;
  const useremail = document.getElementById('loginUserEmail').value;
  const password = document.getElementById('loginPassword').value;

  const storedData = localStorage.getItem(useremail);

  if (storedData) {
    const userData = JSON.parse(storedData);
    console.log("retrieved user date:", userData);
    if (userData.password === password) {
      alert(`Welcome back, ${userData.username}!`);
      localStorage.setItem("loggedInUser", useremail);

      window.location.href= "dashboard.html";
    } else {
      alert("Incorrect password.");
    }
  } else {
    alert("Email not found. Please sign up first.");
  }
});

});

// https://jsonplaceholder.typicode.com/todos api for the assingment

//this one didn't work
// // Save user info on signup
// document.getElementById('signupForm').addEventListener('submit', function(e) {
//   e.preventDefault();

//   const username = document.getElementById('signupUsername').value;
//     const useremail = document.getElementById('signupUseremail').value;
//   const password = document.getElementById('signupPassword').value;

//   // Save to localStorage
//   localStorage.setItem(username, password, useremail);

//   // document.getElementById('message').textContent = 'Signup successful!';
//   alert("Signup successful!");
// });

// // Check user info on login
// document.getElementById('loginForm').addEventListener('submit', function(e) {
//   e.preventDefault();

//   const useremail = document.getElementById('loginUserEmail').value;
//   const password = document.getElementById('loginPassword').value;

//   const storedPassword = localStorage.getItem(useremail);

//   if (storedPassword === password) {
//     // document.getElementById('message').textContent = 'Login successful!';
//     alert(`Welcome ${username}!`);
//   } else {
//     // document.getElementById('message').textContent = 'Invalid username or password.';
//       alert(`Invalid username or password.`);
//   }
// }); 