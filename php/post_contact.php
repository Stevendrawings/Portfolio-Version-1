
<?php
$message = $_POST ['message'];
$headers = 'FROM: stevens7746@live.fr';

mail('stevens7746@live.fr', 'formaulaire de contact', $message, $headers);