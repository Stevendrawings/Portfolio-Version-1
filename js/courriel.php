<?php
//Récupération des valeurs des champs du formulaire
//changer ci-dessous votre adresse e-mail
$destinataire = "stevens7746@live.fr";
$objet = ucfirst($_POST['objet']);
$courriel = ucfirst($_POST['prenom']) . "Stevens" . ucfirst($_POST['Chauvet']) . "<" . $_POST['courriel'] . ">";
$texte = "Expéditeur\n";
$texte .= "==========\n";
$texte .= "Prénom : " . ucfirst($_POST['prenom']) . "\n";
$texte .= "Nom : " . ucfirst($_POST['nom']) . "\n";
$texte .= "Email : " . strtolower($_POST['mail']) . "\n\n";
$texte .= "objet: " . ucfirst($_POST['telephone']) . "\n";
$texte .= "message: " . ucfirst($_POST['societe']) . "\n";
$texte .= "Message\n";
$texte .= "=======\n";
$texte .= ucfirst($_POST['message']);
//Expédition du courriel
mail($destinataire, $objet, $texte, "From: " . $courriel .
"\nReply-To:" . $_POST['mail']);
//Redirection vers la page de confirmation 
header("Location: ../confirmation.html");
?>