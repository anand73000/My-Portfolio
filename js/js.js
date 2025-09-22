let currentPage = window.location.pathname 
   
   let menus = document.querySelectorAll(".menus");


   menus.forEach((links)=>{
    
     if(links.getAttribute("href") == currentPage)
     {
       links.classList.add("active")
     }

   })

   let content = document.querySelector(".content")
   var preloader = document.querySelector(".preloader")

   window.addEventListener("load",()=>{
      setTimeout(()=>{
      preloader.style.display = "none"
      content.style.display = "block"
      },2500)
   })
   
   let nav = document.querySelector(".nav")
   let baricon = document.getElementById("baricon")
  let togglebutton = document.querySelector(".togglebutton")
   togglebutton.addEventListener("click",()=>{
        nav.classList.toggle("active")
        if(nav.classList.contains("active"))
        {
          baricon.classList.remove("fa-bars")
          baricon.classList.add("fa-xmark")
        }
        else
        {
          baricon.classList.remove("fa-xmark")
          baricon.classList.add("fa-bars")
          
        }
   })

  let text = document.querySelector(".text")
  let resumeprojectbtn = document.querySelector(".resumeprojectbtn")
  let textParent = text.parentNode;
  let textNext = text.nextSibling;

  let btnParent = resumeprojectbtn.parentNode;
  let btnNext = resumeprojectbtn.nextSibling;


function moveBtn() {
  if (window.innerWidth <= 480) {
    if (text.parentNode) {
      text.replaceWith(resumeprojectbtn);
    }
  } else {
    
    if (!textParent.contains(text)) {
      textParent.insertBefore(text, textNext);
    }
    if (!btnParent.contains(resumeprojectbtn)) {
      btnParent.insertBefore(resumeprojectbtn, btnNext);
    }
  }
}

window.addEventListener("resize", moveBtn);
moveBtn(); 
 
