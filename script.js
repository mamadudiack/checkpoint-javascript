
//renverser une chaine de caracrére
function renverser(str){
   return str.split('').reverse().join('');
}
console.log(renverser('GOMYCODE'))

//Compter les caractères : Créer une fonction qui compte le nombre de caractères d'une chaîne.

 function count(str){
     return str.length;
    }
console.log(count('qhmqduieii'))

// Implémenter une fonction qui met en majuscule la première lettre de chaque mot d'une phrase.

      function majusculePremiereLettre(phrase) {
  // Convertit toute la phrase en minuscules, puis la divise en un tableau de mots.
  const mots = phrase.toLowerCase().split(' ');

  // Crée un nouveau tableau où chaque mot est transformé.
  const motsMajuscules = mots.map(mot => {
    // S'assure qu'il y a un mot (évite les erreurs si la phrase a plusieurs espaces consécutifs).
    if (mot.length === 0) {
      return '';
    }
    // Prend le premier caractère du mot, le met en majuscule.
    return mot.charAt(0).toUpperCase() + mot.slice(1);
  });

  // Rejoins les mots du tableau transformé en une seule chaîne de caractères.
  return motsMajuscules.join(' ');
}

const maPhrase = "cette phrase est un exemple.";
const result = majusculePremiereLettre(maPhrase);
console.log(result); 

  // Écrire des fonctions pour trouver les valeurs maximales et minimales d'un tableau de nombres
         const nombres =[1,2,3,4,5,6,7,8];
         console.log(Math.max(...nombres));
         console.log(Math.min(...nombres));
 
  // Créer une fonction qui calcule la somme de tous les éléments d'un tableau.
  
 const chiffres = [2,4,6,8,10];
 const somme = chiffres.reduce((acc, valeurcourante) => acc + valeurcourante ,0);
 console.log(somme);
  
  //Implémenter une fonction qui filtre les éléments d'un tableau selon une condition donnée.

const numbers =[1,2,4,6,8];
const resultat= numbers.filter(function(element)  {
  return element > 2;
})
console.log(resultat) ;



// Écrire une fonction pour calculer la factorielle d’un nombre donné.

 function fact(n) {

  let resultat = 1;
  for (let i = 1; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

console.log(fact(3)); 
 
// Créer une fonction pour vérifier si un nombre est premier ou non.
function nbrPremier(nbr){
  for(let i= 2; i <= nbr; i++)
    if( nbr%i === 0) return false;
     
return nbr > 1 ;
}
console.log(nbrPremier(3));

//Implémenter une fonction pour générer la suite de Fibonacci jusqu’à un nombre donné de termes.
function fibonacci(nbr){
      let n1 = 0;
      let n2 = 1;
      let somme = 0;
      for(let i = 0; i <= nbr; i++){

        somme = n1 + n2;
        n1 = n2 ;
        n2 = somme ;

      }
      return nbr? n2:n1 ;
       
}
console.log(fibonacci(4));







