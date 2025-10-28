  const header = document.querySelector(".mainHeader");
  const partnerBtn=document.querySelector(".partner-btn")
  const boxHoverPartner=document.querySelector(".box-hover-partner")
  let barIcon=document.querySelector(".bar-icon")
  let hoverBar=document.querySelector(".hover-bar")
  barIcon.addEventListener("click",()=>{
    hoverBar.classList.remove("-left-64")
    hoverBar.classList.add("left-0")
    
  })
 partnerBtn.addEventListener("click",(e)=>{
  e.preventDefault()
  console.log("hi");
   boxHoverPartner.classList.toggle("invisible")
  
 })

window.addEventListener("scroll", function() {
  if (window.scrollY > 50) {
      header.classList.remove("bg-transparent");
    header.classList.add("bg-black/50");
    header.classList.add("backdrop-blur-md")
  
  } else {
     header.classList.add("bg-transparent");
    header.classList.remove("bg-black/50");
    header.classList.remove("backdrop-blur-md")
   
  }
});
