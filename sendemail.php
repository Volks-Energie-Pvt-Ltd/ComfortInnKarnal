<?php
header('Content-Type: text/plain; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Invalid request method';
    exit;
}

$fname     = isset($_POST['fname']) ? trim($_POST['fname']) : '';
$phone     = isset($_POST['phone']) ? trim($_POST['phone']) : '';
$guests    = isset($_POST['guests']) ? trim($_POST['guests']) : '';
$chcek_in  = isset($_POST['chcek_in']) ? trim($_POST['chcek_in']) : '';
$chcek_out = isset($_POST['chcek_out']) ? trim($_POST['chcek_out']) : '';

if ($fname === '' || $phone === '' || $chcek_in === '' || $chcek_out === '') {
    echo 'Please fill all required fields.';
    exit;
}

if (!preg_match('/^[0-9]{10}$/', $phone)) {
    echo 'Please put 10 digit mobile number';
    exit;
}

echo '1';
