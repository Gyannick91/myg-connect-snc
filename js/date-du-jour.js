// =============================================================
// date-du-jour.js — MYG Connect
// Affiche la date et l'heure de Bruxelles dans le petit calendrier
// (remplace l'émoji 📅 qui montre toujours "JUL 17" sur Apple)
// =============================================================

function mettreAJourCalendrier() {
  const maintenant = new Date(); // date et heure actuelles de l'appareil du visiteur

  // Mois abrégé en français, heure de Bruxelles ; on retire le point ("déc." -> "DÉC")
  const mois = maintenant
    .toLocaleDateString('fr-BE', { month: 'short', timeZone: 'Europe/Brussels' })
    .replace('.', '')
    .toUpperCase();

  // Numéro du jour (1 à 31)
  const jour = maintenant.toLocaleDateString('fr-BE', { day: 'numeric', timeZone: 'Europe/Brussels' });

  // Heure au format 21:24
  const heure = maintenant.toLocaleTimeString('fr-BE', {
    hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Brussels'
  });

  // Si la page n'a pas de calendrier, on s'arrête (pas d'erreur sur les autres pages)
  const elMois = document.getElementById('cal-mois');
  if (!elMois) return;

  // On écrit les valeurs dans le calendrier
  elMois.textContent = mois;
  document.getElementById('cal-jour').textContent = jour;
  document.getElementById('cal-heure').textContent = heure;
}

mettreAJourCalendrier();                   // une première fois au chargement de la page
setInterval(mettreAJourCalendrier, 30000); // puis toutes les 30 secondes (30 000 millisecondes)