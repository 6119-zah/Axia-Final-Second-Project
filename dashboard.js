      // Get username from localStorage and display it
      const loggedInEmail = localStorage.getItem("loggedInUser");
      if (loggedInEmail) {
        let userData = JSON.parse(localStorage.getItem(loggedInEmail));
        document.getElementById("welcomeMessage").textContent = `Hello, ${userData.username}.`;

        document.getElementsByClassName("name").textContent = `${userData.username}`;


        
        const dashboard =  document.getElementById('dashboard');
        const profile = document.getElementById("profile");
        const dashboardHome = document.getElementById('dashboard-home');
        const profileContainer = document.getElementById('profile-container');
        const courses = document.getElementById("courses");
        const  coursespage = document.querySelector(".courses-page");
        const assignments = document.getElementById("assignments");
        const assignmentspage = document.getElementById("assignmentspage");


        profile.addEventListener("click", () =>{
         profileContainer.innerHTML = `
          <div class="profile-page">
            <div class="profile-name">
              <span class="uil">
                <ion-icon name="person"></ion-icon>
              </span>
              <h2 class="username">${userData.username}</h2>
            </div>
            <div class="profile-box">
              <div class="profile-progress">
                <h4> Courses</h4>
                <p> Number of Completed Courses: 0 </p>
              </div>
              <div class="profile-progress">
                <h4> Games </h4>
                <p> Number of Games Created: 0 </p>
              </div>
              <div class="profile-progress">
                <h4> Assignments </h4>
                <p> Number of Assignments Done: 0 </p>
              </div>
            </div>
          </div>
       `;

        profile.classList.add("active")
        dashboard.classList.remove("active");
        courses.classList.remove("active");
        assignments.classList.remove("active");
        coursespage.style.display = "none";
        dashboardHome.style.display="none";
        assignmentspage.style.display="none";
        profileContainer.style.display="flex"; 
    });
        
        
       

        dashboard.classList.add("active");

        dashboard.addEventListener('click',  () => {
         profile.classList.remove("active");
         courses.classList.remove("active");
         assignments.classList.remove("active");
         profileContainer.style.display="none";
         coursespage.style.display = "none";
         assignmentspage.style.display="none";

         dashboardHome.style.display="flex";
         dashboard.classList.add("active");
    
       });

        courses.addEventListener("click", () => {
          courses.classList.add("active");
          profile.classList.remove("active");
          dashboard.classList.remove("active");
          assignments.classList.remove("active");
          profileContainer.style.display="none";
          dashboardHome.style.display="none";
          assignmentspage.style.display="none";

          coursespage.style.display="flex";
          coursespage.innerHTML = `
             <div class="dash-box">
              <span class="uil">
                <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
             <div class="dash-box">
                <span class="uil">
                <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
             <div class="dash-box">
               <span class="uil">
                <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
             <div class="dash-box">
              <span class="uil">
               <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
             <div class="dash-box">
             <span class="uil">
               <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
            <div class="dash-box">
              <span class="uil">
                <ion-icon name="book-outline"></ion-icon>
               </span>
                <h2 class="assignment-title"></h2>
              <div class="ass-stats"></div>
             </div>
          `;
        });

   

        assignments.addEventListener('click',  () => {
         profile.classList.remove("active");
         courses.classList.remove("active");
         dashboard.classList.remove("active");
         assignments.classList.add("active");
         profileContainer.style.display="none";
         assignmentspage.style.display="flex";
         coursespage.style.display = "none";
         dashboardHome.style.display = "none";
         profileContainer.style.display = "none";

         assignmentspage.innerHTML = `
           <div class="dash-box">
              <span class="uil">  
                <ion-icon name="laptop-outline"></ion-icon>
              </span>
               <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">---</div>
             </div>
             <div class="dash-box">
               <span class="uil">  
                <ion-icon name="laptop-outline"></ion-icon>
              </span>
               <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">---</div>
             </div>
             <div class="dash-box">
               <span class="uil">  
                <ion-icon name="laptop-outline"></ion-icon>
              </span>
               <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">---</div>
             </div>
             <div class="dash-box">
               <span class="uil">  
               <ion-icon name="laptop-outline"></ion-icon>
              </span>
               <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">
              ---</div>
             </div>
             <div class="dash-box">
               <span class="uil">  
               <ion-icon name="laptop-outline"></ion-icon>
              </span>
               <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">---</div>
             </div>
            <div class="dash-box">
              <span class="uil">  
              <ion-icon name="laptop-outline"></ion-icon>
              </span>
              <h2 class="assignment-title">Loading...</h2>
              <div id="ass-stats">---</div>
             </div>
         `;
       });

    const lightTheme = document.getElementById("lightTheme");
    const darkTheme = document.getElementById("darkTheme");
    const maindash = document.querySelector(".dashboard-js");

    // lightTheme.addEventListener("click", () =>{
    //    maindash.classList.add("light-theme");
    // })
       fetch('https://jsonplaceholder.typicode.com/todos')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        const assignmentList = document.getElementById("ass-stats");
    assignmentList.innerHTML = ""; // Clear any previous content

    data.slice(0, 6).forEach((item) => {
      const div = document.createElement("div");
      div.className = "assignment-item";
      div.innerHTML = `
        <h4>${item.title}</h4>
        <p>Status: ${item.completed ? "✅ Completed" : "❌ Pending"}</p>
      `;
      assignmentList.appendChild(div);
    });

      })
      .catch((error)=> {
        console.log("Error fetching assignments", error.message || error);
        // document.getElementById("profile-container").innerHTML = `An Error Occured`
      });
    
      }
      // https://fakestoreapi.com/products
          // https://jsonplaceholder.typicode.com/todos
    

