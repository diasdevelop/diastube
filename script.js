const inpt = document.querySelector("input");
const btnAC = document.querySelector(".AddCapas");
const btnAV = document.querySelector(".AddVideos");
const btnUpdate = document.querySelector(".UpDate")
const tela = document.querySelector(".tela");
const ListaVideos = document.querySelector(".videos");

let capas = []

btnUpdate.addEventListener("click", ()=> {

  ListaVideos.textContent = ""

    capas = inpt.value.split(",").map(item => item.trim());
   
    for (let i = 0; i < capas.length; i++) {
    
      const capa = document.createElement("img");
      ListaVideos.appendChild(capa);
      capa.classList.add("capa");
      capa.src = capas[i];
      inpt.value = ""
    
capa.addEventListener("click", () => {
 
    tela.src = capas[i].replace("/hqdefault.jpg", "").replace("https://i.ytimg.com/vi/", "https://www.youtube.com/embed/");
  });
   
} 
  
  });
  
 


     




