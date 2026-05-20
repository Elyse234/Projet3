function adminMode() {
    //on va récupérer le token de localstorage 
    const token = localStorage.getItem("token")
    //on selectionne les elements qu'on va modifier en mode connecté  
    const banner = document.querySelector(".edit-banner")
    const editLink = document.querySelector(".edit-link")
    const filters = document.querySelector(".filters")
    const login = document.querySelector("nav ul li:nth-child(3) a")

    //Si un token existe 
    if (token) {
        if (banner) {
            banner.classList.remove("hidden")
        }
        if (editLink) {
            editLink.classList.remove("hidden")
        }
        if (filters) {
            filters.classList.add("hidden")
        }
        if (login) {
            login.textContent = "logout"
        }
        login.style.cursor = "pointer"
        login.onclick = () => {
            localStorage.removeItem("token")
            //on recharge la page 
            location.reload()
        }
    }
    else {
        //Si aucun token 
        if (login) {
            login.textContent = "login"
        }
    }


}





const gallery = document.querySelector(".gallery")
let allWorks = []
let allCategories = []

async function getWorks() {
    try {
        const reponse = await fetch("http://localhost:5678/api/works")
        allWorks = await reponse.json();
        displayWorks(allWorks)
    }
    catch (error) {
        console.log("erreur des travaux", error)
    }
}

async function displayWorks(works) {

    gallery.innerHTML = ""

    works.forEach(work => {
        const figure = document.createElement("figure")
        const img = document.createElement("img")
        img.src = work.imageUrl
        img.alt = work.title

        const caption = document.createElement("figcaption")
        caption.textContent = work.title

        figure.appendChild(img)
        figure.appendChild(caption)
        gallery.appendChild(figure)

    })


}


async function getCategories() {
    try {
        const reponse = await fetch("http://localhost:5678/api/categories")
        allCategories = await reponse.json();
        createFilters()
        fillCategorySelect();
        adminMode();

    }
    catch (error) {
        console.log("erreur categories", error)
    }
}

const filterButtons = [];

function createFilters() {
    const portfolio = document.querySelector("#portfolio")
    const filterContainer = document.createElement("div")
    filterContainer.classList.add("filters")

    const allBtn = document.createElement("button");
    allBtn.textContent = "Tous"
    allBtn.classList.add("filter-btn", "active")
    allBtn.dataset.categoryId = 0;

    filterButtons.push(allBtn);

    allBtn.addEventListener("click", () => {
        displayWorks(allWorks)
        setActive(0)
    })

    filterContainer.appendChild(allBtn)

    allCategories.forEach(cat => {
        const btn = document.createElement("button")
        btn.textContent = cat.name
        btn.classList.add("filter-btn")
        btn.dataset.categoryId = cat.id;

        btn.addEventListener("click", () => {
            const filtered = allWorks.filter(work => work.categoryId === cat.id)
            displayWorks(filtered)
            setActive(cat.id)
        })
        filterContainer.appendChild(btn)

        filterButtons.push(btn);
    })
    portfolio.insertBefore(filterContainer, gallery)
}

function setActive(catId) {
    filterButtons.forEach((btn) => {
        if (+btn.dataset.categoryId === catId) {
            btn.classList.add("active")
        } else {
            btn.classList.remove("active")
        }
    })
}

getWorks()
getCategories()

//modal
const modal = document.getElementById("modal");
const openBtn = document.querySelector(".edit-link")
const closeBtn = document.getElementById("close")
// const overlay = document.getElementById("overlay")
//ouverture du modal
openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden")
    displayModalGallery();//recuperer les images 
    resetModal()//retour etat initial 
})
//fermeture du modal avec le bouton X
closeBtn.addEventListener("click", closeModal);
//fermeture via click sur overlay
// overlay.addEventListener("click", closeModal)
//fonction de fermeture du modal
function closeModal() {
    modal.classList.add("hidden");
}
const addBtn = document.getElementById("add")
const form = document.getElementById("form")
const backBtn = document.getElementById("back")
const galleryModal = document.getElementById("modal-gallery")
const title = document.getElementById("title")
const sepGallery = document.getElementById("sep-gallery");
const sepForm = document.getElementById("sep-form")
//passage en mode ajout d'une photo 
addBtn.addEventListener("click", () => {
    form.classList.remove("hidden");
    galleryModal.classList.add("hidden")
    backBtn.classList.remove("hidden")
    addBtn.classList.add("hidden")
    sepGallery.classList.add("hidden")
    sepForm.classList.remove("hidden")
    title.textContent = "Ajout photo"//changement de titre


})
//retour en mode gallery 
backBtn.addEventListener("click", () => {
    form.classList.add("hidden")
    galleryModal.classList.remove("hidden")
    addBtn.classList.remove("hidden")
    backBtn.classList.add("hidden")
    backBtn.classList.add("hidden")
    title.textContent = "Galerie photo"
    sepGallery.classList.remove("hidden")
    sepForm.classList.add("hidden")


})
function displayModalGallery() {
    const container = document.getElementById("modal-gallery")
    container.innerHTML = ""
    //boucle sur touts les projets 
    allWorks.forEach(work => {
        const figure=document.createElement("figure")
        //creation d'un element image 
        const img = document.createElement("img")
        //source d'image
        img.src = work.imageUrl
        img.alt=work.title
        //ajout dans la galerie
//icone de suppression
const trash=document.createElement("button")
//ajouter css 
trash.classList.add("delete-btn")
trash.innerHTML='<i class="fa-regular fa-trash-can"></i>'
trash.addEventListener("click",()=>{
    deleteWork(work.id)
})
   
    figure.appendChild(img)
    figure.appendChild(trash)
        container.appendChild(figure)

    }
    
    )

}
function resetModal() {
    form.classList.add("hidden");
    galleryModal.classList.remove("hidden")
    addBtn.classList.remove("hidden")
    backBtn.classList.add("hidden")
    title.textContent = "Galerie photo"
}
//preview image upload
const inputFile = document.getElementById("image")
const titleInput = document.getElementById("title_image")
const categorySelect = document.getElementById("category")
const validateBtn = document.querySelector(".valider")

// bouton désactivé au départ
validateBtn.disabled = true

function updateSubmitButton() {
    const hasTitle = titleInput.value.trim() !== ""
    const hasCategory = categorySelect.value !== ""
    const hasImage = inputFile.files.length > 0

    if (hasTitle && hasCategory && hasImage) {
        validateBtn.disabled = false
        validateBtn.classList.add("active")
    } else {
        validateBtn.disabled = true
        validateBtn.classList.remove("active")
    }
}

// écoute des changements
titleInput.addEventListener("input", updateSubmitButton)
categorySelect.addEventListener("change", updateSubmitButton)
inputFile.addEventListener("change", updateSubmitButton)
//zone preview
const preview = document.getElementById("preview")
const uploadContent = document.querySelector(".uplaod-content")
//quand une image est selectionnée
inputFile.addEventListener("change", () => {
    const file = inputFile.files[0]//recuperer le fichier 
    if (!file) return;//si aucun fichier ->stop
   
    //lecture du fichier image 
    const reader = new FileReader()
    reader.onload = (e) => {
        //afficher l'image dans preview
        preview.src = e.target.result;
        //montre le preview
        preview.classList.remove("hidden")
        //cache zone upload
        uploadContent.classList.add('hidden')

    }
    //lire le fichier 
    reader.readAsDataURL(file)


})
//remplissage du select categorie 
function fillCategorySelect() {
    const select = document.getElementById("category")
    //reset du select
    select.innerHTML = '<option value=""></option>'
    //boucle sur toutes les categories
    allCategories.forEach(cat => {
        //creation des options
        const option = document.createElement("option")
        //valeur option=id categorie 
        option.value = cat.id
        //texte affiché 
        option.textContent = cat.name
        select.appendChild(option)
    })
}
//fonction qui supprime un projet
async function deleteWork(id){
    try{
        const token=localStorage.getItem("token");
        const response=await fetch(`http://localhost:5678/api/works/${id}`,
        {
            method:"DELETE",
            headers:{Authorization:`Bearer ${token}`
        }
            });
            if(!response.ok){
                throw new Error("Suppression echouée")
            }
            //mise à jour des données
            allWorks=allWorks.filter(work=>work.id!==id);
            //mise à jour dans la galerie principale 
            // figureElement.remove()
                  displayWorks(allWorks)
            // //mise a jour dans la galerie modale 
             displayModalGallery();
        
        }
        catch(error){
            console.log("Erreur suppression:",error)
        }   
}
//validation formulaore 
function validateForm(){
    const title=document.getElementById("title_image")
       const category=document.getElementById ("category")
       const image=document.getElementById("image")
       const errorMessage=document.getElementById("form-error")

       let isValid=true//variable qui indique si le formulaire est valide ou non 
       errorMessage.textContent=""
       errorMessage.classList.add("hidden")
        if(title.value.trim()===""){
            title.classList.add("input-error")
                isValid=false
            
        }
        if(category.value===""){
             category.classList.add("input-error")
                isValid=false
        }
        if(!image.files[0]){//verifie si aucune image n'est sélectionnée 
        errorMessage.textContent="Veuillez ajouter une image"  
        errorMessage.classList.remove("hidden")
        isValid=false  
        }
        if(!isValid && errorMessage.textContent===""){
            errorMessage.textContent="Veuillez remplir tous les champs"
            errorMessage.classList.remove("hidden")
        }
        return isValid;

}

//l'ajout d'un projet 
async function addWork(){
    const token=localStorage.getItem("token")
    const formData=new FormData()
    formData.append("title",document.getElementById("title_image").value)
    formData.append("category",document.getElementById("category").value)
    formData.append("image",document.getElementById("image").files[0])
    try{
        const response=await fetch(`http://localhost:5678/api/works`,{
            method:"POST",
            headers:{
                Authorization:`Bearer ${token}`
            },
            body:formData//envoie des données(titre,categorie,image)
        })
        if(!response.ok){
            throw new Error("Erreur de l'api:",error);
        }
        const newWork=await response.json()
        //mise à jour de l'interface
        allWorks.push(newWork)
        displayWorks(allWorks);
        displayModalGallery()
        resetModal();
        closeModal();
    }
    catch(error){
        console.log(error);
         document.getElementById("form-error").textContent="Erreur lors de l'envoi"
    document.getElementById("form-error").classList.remove("hidden")
    }
}
   

    //ecoute le clic sur le bouton "valider"
    document.querySelector(".valider").addEventListener("click",(e)=>{
        e.preventDefault()//empeche le rechargement de la page
        if(validateForm()){
        addWork()
        }
    }
    )

