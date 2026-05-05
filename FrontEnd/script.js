

const gallery=document.querySelector(".gallery")

async function getWorks(){
    try{
        const reponse=await fetch("http://localhost:5678/api/works")
        const works=await reponse.json()

        gallery.innerHtml=""

        works.forEach(work=>{
            const figure=document.createElement("figure")
            const img=document.createElement("img")
            img.src=work.imageUrl
            img.alt=work.title

            const caption=document.createElement("figcaption")
            caption.textContent=work.title

            figure.appendChild(img)
            figure.appendChild(caption)
            gallery.appendChild(figure)

        })
    }catch(error){
        console.log("erreur du chargement des travaux :",error)
    }

}

getWorks()

