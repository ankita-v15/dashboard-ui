const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click",()=>{
  document.body.classList.toggle("light-theme");
});



const navLinks =
document.querySelectorAll(".menu a");

navLinks.forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    const targetId =
    this.getAttribute("href");

    const targetSection =
    document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior:"smooth"
    });

  });

});

const purchaseBtns =
document.querySelectorAll(".price-card button");

const notification =
document.getElementById("notification");

purchaseBtns.forEach(btn => {

  btn.addEventListener("click", function() {

    const planName =
    this.parentElement
    .querySelector("h3")
    .textContent;

    notification.textContent =
    `${planName} Plan Selected`;

    notification.classList.add("show");

    setTimeout(() => {

      notification.classList.remove("show");

    }, 2000);

  });

});

const searchInput =
document.getElementById("search-input");

const searchResults =
document.getElementById("search-results");

const searchableData = [

  {
    name:"Dashboard",
    id:"dashboard"
  },

  {
    name:"Pricing",
    id:"pricing"
  },

  {
    name:"Analytics",
    id:"analytics"
  },

  {
    name:"Settings",
    id:"settings"
  }

];

searchInput.addEventListener("keyup", () => {

  const value =
  searchInput.value.toLowerCase();

  searchResults.innerHTML = "";

  if(value === ""){
    return;
  }

  searchableData.forEach(item => {

    if(
      item.name.toLowerCase()
      .includes(value)
    ){

      const div =
      document.createElement("div");

      div.classList.add("result-item");

      div.textContent = item.name;

      div.addEventListener("click", () => {

        document
        .getElementById(item.id)
        .scrollIntoView({
          behavior:"smooth"
        });

        searchResults.innerHTML = "";

        searchInput.value = "";

      });

      searchResults.appendChild(div);

    }

  });

});

const menuBtn =
document.getElementById("menu-btn");

const sidebar =
document.querySelector(".sidebar");

menuBtn.addEventListener("click", () => {

  sidebar.classList.toggle("show");

});

/* SETTINGS BUTTONS */


// DARK THEME BUTTON

const themeSettingBtn =
document.getElementById(
  "theme-setting-btn"
);

themeSettingBtn.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "light-theme"
    );

    if(
      document.body.classList.contains(
        "light-theme"
      )
    ){

      themeSettingBtn.textContent =
      "Disable";

    }else{

      themeSettingBtn.textContent =
      "Enable";

    }

});



// EMAIL BUTTON

const emailBtn =
document.getElementById(
  "email-btn"
);

emailBtn.addEventListener(
  "click",
  () => {

    if(
      emailBtn.textContent === "Active"
    ){

      emailBtn.textContent =
      "Disabled";

      emailBtn.style.background =
      "#ef4444";

    }else{

      emailBtn.textContent =
      "Active";

      emailBtn.style.background =
      "#10b981";

    }

});



// PRIVACY MODAL

const privacyBtn =
document.getElementById(
  "privacy-btn"
);

const privacyModal =
document.getElementById(
  "privacy-modal"
);

const closeModal =
document.getElementById(
  "close-modal"
);


privacyBtn.addEventListener(
  "click",
  () => {

    privacyModal.style.display =
    "flex";

});


closeModal.addEventListener(
  "click",
  () => {

    privacyModal.style.display =
    "none";

});