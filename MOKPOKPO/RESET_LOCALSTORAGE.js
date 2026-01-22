// Script à exécuter dans la console du navigateur pour réinitialiser les données
// Ouvrez la console (F12) et collez ce code :

// Option 1 : Réinitialiser toutes les données
localStorage.clear();
location.reload();

// OU Option 2 : Garder vos informations mais réinitialiser la candidature
// Décommentez les lignes suivantes (enlevez //) :
// const session = JSON.parse(localStorage.getItem('univ_session'));
// if (session && session.data) {
//   session.data.candidatureEnCours = true; // Mettre à true si vous avez une candidature
//   localStorage.setItem('univ_session', JSON.stringify(session));
// }
// const users = JSON.parse(localStorage.getItem('univ_users'));
// if (users && users.length > 0) {
//   users.forEach(user => {
//     if (user.data && user.data.formationChoisie) {
//       user.data.candidatureEnCours = true; // Mettre à true pour chaque utilisateur avec candidature
//     }
//   });
//   localStorage.setItem('univ_users', JSON.stringify(users));
// }
// location.reload();
