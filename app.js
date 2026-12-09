// Vas lire dans le fichier JSON pour récupérer les infos des planetes

fetch("data_planete.json")
.then(rep=>{ // Transforme ce que tu as lu en un objet exploitable
  return rep.json()
})
.then(data=>{
  // Ma donnée est accessible ici
  console.log(data)
  affiche(data)
  // Je vais chercher le bouton dans le document
  let bouton = document.getElementById("btnTaille")
  bouton.addEventListener("click",()=>{
  // Je trie le tableau de données
    let tableauTrie = data.sort((a, b) => a.diametre - b.diametre)
  // J'affiche le tableau de données *
  affiche(tableauTrie)
  })

    // Je vais chercher le bouton dans le document
  let bouton1 = document.getElementById("btnDist")
  bouton1.addEventListener("click",()=>{
  // Je trie le tableau de données
    let tableauTrie = data.sort((a, b) => a.distanceSoleil - b.distanceSoleil)
  // J'affiche le tableau de données *
  affiche(tableauTrie)
  })

}) 

// Role : Affiche dans le document "Les Planetes"
// Parametre : Planetes, le tableau de planetes
// Return : Rien
function affiche(planetes){
  let section = document.getElementById("lesPlanetes")
  // Vide la selection :
  section.innerHTML=""
// Je parcours mon tableau de planètes :
// Pour chacune des planètes,
planetes.forEach(planete=>{
// Je construit le template en injectant la donnée
    let template = `<div class="card">
        <img src="assets/${planete.image}" alt="">
        <h2>${planete.nom}</h2>
        <h3>Distance du soleil : ${planete.distanceSoleil} km</h3>
        <p>${planete.description}</p>
        </div>`
// Je l'envoie dans le document là où je souhaite l'afficher
    section.innerHTML += template
})


}