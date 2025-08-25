const navbartog = document.querySelector(".navtog");
const menu= document.querySelector('.menu');
navbartog.addEventListener('click',() =>{
    navbartog.classList.toggle('active');
    menu.classList.toggle('active');
        
    
}  );

const navitems= [
    {name:"Home",link:"#header"},
     {name:"For Him",link:"#menpg"},
     {name:"For Her",link:"#womenpg"},
     {name:"foods",link:"#"},
     {name:"Attractions",link:"#"}];
const navbar= document.getElementById("sidemenu");
navitems.forEach(item => {
  const li = document.createElement("li");
  const a =document.createElement("a");
   a.textContent = item.name;
  a.href = item.link;
  li.appendChild(a);
  navbar.appendChild(li);
 
});
