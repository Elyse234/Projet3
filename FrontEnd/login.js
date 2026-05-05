const form= document.querySelector("#login-form")
form.addEventListener("submit",async(e)=>{
//empecher le rechargement automatique de la page lors de l'envoi du formulaire
e.preventDefault()
//on récupere la valeur saisie dans le champ email & mot de passe
const email=document.querySelector("#email").value
const password=document.querySelector("#password").value

const reponse=await fetch("http://localhost:5678/api/users/login",
    {
    method:"POST",
    headers:{"Content-type":"application/json"},
    //On transforme les données JS(email,password)en JSON 
    body:JSON.stringify({email,password})})
    //(connexion reussite)
    if(reponse.ok){
        const data=await reponse.json()
        //on stocke ke token dans le localStorage du navigateur 
        localStorage.setItem("token",data.token)
        //redirection
        window.location.href="index.html"


    }
    else{
        document.querySelector("#error-message").textContent="Email ou mot de passe incorrect";
    }

    }

)
