const titre = document.querySelector('h1');

// titre.textContent = 'Bienvenue chez les noobs !!';


const boutonAjout = document.querySelector('#bouton-ajout');

boutonAjout.addEventListener('click', (event) => {
    const liste = document.getElementById('navigation');
    const nouvelleEntree = document.createElement('li');
    nouvelleEntree.textContent = 'Nouvelle entrée';
    liste.appendChild(nouvelleEntree);
}
)

