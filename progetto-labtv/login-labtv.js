 //test console.log("ciao")

//sezione accedi-registrazione

const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const iconClose = document.querySelector('.icon-close');



//attiva il pulsante registrati
registerLink.addEventListener('click', ()=>{
wrapper.classList.add('active');

});

//attiva il pulsante login
loginLink.addEventListener('click', ()=>{
    wrapper.classList.remove('active');

});

   //la X chiude la pagina e ritorna alla paghina sorgente 

//sezione caso di errore inserimento dei campi Login
document.addEventListener("DOMContentLoaded",load);

function load()
{


    let modulo=document.querySelector("form");
    let mail,pass;

    modulo.addEventListener("submit",function(event){
    event.preventDefault();
      //console.log("submit");//test


    mail=document.getElementById("mail");
    pass=document.getElementById("pass");
    console.log(nome);
    console.log(mail);
    console.log(pass); 

    
    campoVuoto(mail,"e-mail obbligatoria");
    campoVuoto(pass,"password obbligatoria");
    console.log(mail)

    let risposta=checkmail(mail);
    console.log(risposta);
    if(risposta==true)
    {
    mail.classList.remove("inputerrore");
    mail.nextElementSibling.display="none";
    }
       //mentre con l else
    else
    {
    mail.classList.add("inputerrore");
    mail.nextElementSibling.display="block";
    mail.nextElementSibling.innerHTML="Email obbligatoria!"
    }

    if(document.querySelector(".inputerrore")==null)
    {
        console.log("vai con i dati");
        this.submit();
    }
    })//modulo function chiusura
}//funciont load chiusura

function campoVuoto(input,messaggio)
{    
    console.log(input);

    if(input.value.trim().length==0)
    {
        console.log("errore");
        input.nextElementSibling.innerHTML=messaggio;
        input.nextElementSibling.style.display="block";
        input.classList.add("inputerrore");
    }
    else
    {
        console.log("corretto");
        input.nextElementSibling.style.display="none";
        input.classList.remove("inputerrore");
    }

   }  //chiusura functioncampoVuoto


//REGULAR EXPRESSION PRESO SU STACKOVERFLOW 
function checkmail(indirizzo)
{
    console.log(indirizzo)
let regex=/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i

//significa che si testa su questa email 
let esito=regex.test(indirizzo.value);

console.log(esito);

    return esito;
}








