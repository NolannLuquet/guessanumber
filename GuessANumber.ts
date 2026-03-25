/*

À partir de l'HTML fourni, construire un jeu de "Devine le Nombre".
L'ordinateur choisit un nombre secret entre 1 et 5000. Le joueur utilise
le clavier numérique pour proposer un nombre, et reçoit un indice à chaque tentative.

Le clavier dans le HTML appelle directement handle_input avec le caractère cliqué.
Le bouton OK appelle handle_input() sans paramètre.
C'est donc une seule fonction qui gère tout : les chiffres, le clear, et la validation.

Logique du jeu :

1. Au lancement, générer un nombre secret entre 1 et 5000
   (Math.floor(Math.random() * 5000) + 1) et l'afficher dans la console avec console.log

2. Fonction handle_input (reçoit un paramètre "key" de type string) :

   - Si key est un chiffre ("0" à "9") :
       → Ajouter la valeur à la tentative actuelle et mettre à jour l'affichage

   - Si key vaut "C" :
       → Reset la tentative actuelle

   - Si key vaut "OK" :
       → Indiquer à l'aide de la div "feedback" si le nombre secret est plus petit, plus grand ou s'il a trouvé.

3. Fonction restart (branchée sur le bouton "retry") :
   - Générer un nouveau nombre secret
   - Vider les affichages : display à "_", feedback à "", attempts à ""

*/

let secret_number: number = Math.floor(Math.random() * 5000) + 1;
let current_input: string = "";
let game_over: boolean = false;
let attempts: number = 0;

console.log("Nombre secret : " + secret_number);

let display = document.getElementById("display") as HTMLDivElement;
let feedback = document.getElementById("feedback") as HTMLDivElement;
let attemptsDisplay = document.getElementById("attempts") as HTMLParagraphElement;
let retryButton = document.getElementById("retry") as HTMLButtonElement;


 
function handle_input(key: string): void {

    if (game_over) return;

    if (key >= "0" && key <= "9") {
        current_input += key;
        display.textContent = current_input;
    } else if (key === "C") {
        current_input = "";
        display.textContent = "_";
    } else if (key === "OK") {
        if (current_input === "") return;

    let guess: number = Number(current_input);
    attempts++;
    attemptsDisplay.textContent = "Tentatives : " + attempts;

    if (guess < secret_number) {
        feedback.textContent = "Plus grand !";
    } else if (guess > secret_number) {
        feedback.textContent = "Plus petit !";
    } else {
        feedback.textContent = "Bravo ! Tu as trouvé " + secret_number + " en " + attempts + " tentatives !";
        game_over = true;
        retryButton.hidden = false;
    }
 
    current_input = "";
    display.textContent = "_";
  }
}


function restart(): void {
  secret_number = Math.floor(Math.random() * 5000) + 1;
  current_input = "";
  game_over = false;
  attempts = 0;
 
  display.textContent = "_";
  feedback.textContent = "";
  attemptsDisplay.textContent = "";
  retryButton.hidden = true;
}
 
retryButton.addEventListener("click", restart);