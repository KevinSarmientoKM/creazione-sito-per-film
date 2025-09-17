//test per collegamento console.log("test");
//sezione slider 
document.addEventListener("DOMContentLoaded",function(){

    let slider=document.getElementById("slider");
//intervallo tra le slide
    let animazione;   
    animazione=setInterval(muoviSlide,6000);

    slider.addEventListener("mouseover",function(){
    clearInterval(animazione); //blocco l intervallo
    })//muouseover function

    slider.addEventListener("mouseleave",function(){
animazione=setInterval(muoviSlide,4000);

    })//mouseleave function
    //Sezione Arrow 
    const arrows = document.querySelectorAll(".arrow");
    const movieLists = document.querySelectorAll(".movie-list");
    
    arrows.forEach((arrow, i) => {
        const itemNumber = movieLists[i].querySelectorAll("img").length;
        let clickCounter = 0;
        arrow.addEventListener("click", ()=>{
        const ratio = Math.floor(window.innerWidth / 380);
        clickCounter++;

        if (itemNumber - (5 + clickCounter) + (5 - ratio) >= 0) 
        {
        movieLists[i].style.transform = `translateX(${movieLists[i].computedStyleMap().get("transform")[0].x.value - 480}px)`; 
        } 
        else {
        movieLists[i].style.transform = "translateX(0)";
        clickCounter = 0; //reset click counter
        }
        });//arrow addeventlistener
        });//ciclo foreach






});//DOMCounteLoaded chiusura

//slider funzione dichiarato fuori dal DOM
function muoviSlide()
{ //classe visibile su css
    let imgVisibile=document.querySelector("#slider .visibile");
    console.log(imgVisibile);

    let imgSuccessiva=imgVisibile.nextElementSibling;
    console.log(imgSuccessiva);

    let imgLeft=document.querySelector("#slider .moveLeft");
    console.log(imgLeft);
    
    if(imgSuccessiva==null)
    {
        imgSuccessiva=imgVisibile.parentElement.children[0];
    }

    imgVisibile.classList.replace("visibile","moveLeft");
    imgSuccessiva.classList.add("visibile")
    if(imgLeft!=null)
    {
        imgLeft.classList.remove("moveLeft");
    }
    
}//muoviSlide chiusura


