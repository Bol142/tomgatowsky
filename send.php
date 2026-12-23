<?php
/* Inoltra il modulo contatti a una casella email. Non salva nulla sul server. */
const DESTINATARIO = '__EMAIL__';
const MITTENTE     = 'noreply@tomgatowsky.it'; // deve essere un indirizzo del tuo dominio su Aruba
const OGGETTO      = 'Tom Gatowsky: nuovo messaggio dal sito';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function esci($ok, $msg, $code = 200) {
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'msg' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}
function pulisci($s, $max) {
    $s = trim((string)$s);
    $s = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $s); // niente iniezione di intestazioni
    return mb_substr($s, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') esci(false, 'Metodo non consentito.', 405);
if (strpos(DESTINATARIO, '@') === false) esci(false, 'Il modulo non è ancora configurato.', 500);

// anti-spam: campo trappola e tempo minimo di compilazione (3 secondi)
if (!empty($_POST['_gotcha'])) esci(true, 'Messaggio inviato.');
$t = (int)($_POST['t'] ?? 0);
if ($t > 0 && (time() * 1000 - $t) < 3000) esci(false, 'Attendi qualche secondo e riprova.', 429);

$nome   = pulisci($_POST['nome'] ?? '', 120);
$email  = pulisci($_POST['email'] ?? '', 160);
$motivo = pulisci($_POST['motivo'] ?? '', 120);
$msg    = mb_substr(trim((string)($_POST['msg'] ?? '')), 0, 5000);

if ($nome === '' || $msg === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    esci(false, 'Controlla nome, email e messaggio.', 422);
}

$corpo = "Nome: $nome\nEmail: $email\nMotivo: $motivo\n\n$msg\n\n--\nInviato dal modulo del sito. Per rispondere usa Rispondi.";
$oggetto = '=?UTF-8?B?' . base64_encode(OGGETTO . ($motivo ? " ($motivo)" : '')) . '?=';
$intest = [
    'From: Sito Tom Gatowsky <' . MITTENTE . '>',
    'Reply-To: ' . $nome . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP',
];
$ok = @mail(DESTINATARIO, $oggetto, $corpo, implode("\r\n", $intest), '-f' . MITTENTE);
if ($ok) esci(true, 'Messaggio inviato.');
esci(false, 'Invio non riuscito. Riprova tra poco.', 500);
