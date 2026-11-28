<?php
// Gated PDF downloads: validates the visitor's details, emails them to the
// team, appends them to private/log/downloads.csv, then returns the file.
//
// Who gets the email: the comma-separated addresses in private/notify.txt,
// which the deploy writes from the GitHub variable DOWNLOAD_NOTIFY_TO.
// If that is missing, the public contact address below is used.
declare(strict_types=1);

const FALLBACK_RECIPIENT = 'jemma@nchg.co.uk';
const SENDER = 'website@nchg.co.uk';
const MAX_PER_HOUR = 20; // per IP address

$FILES = [
    'flyer'        => ['NCHG-product-flyer.pdf', 'Product flyer'],
    'grade-23-pro' => ['NCHG-Grade-23-Pro-one-pager.pdf', 'Grade 23 Pro one-pager'],
    'amrc-report'  => ['NCHG-AMRC-Ti64-10-90-report.pdf', 'AMRC Ti64 10-90 report'],
];

$root   = dirname(__DIR__);
$logDir = $root . '/private/log';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function fail(int $code, string $message): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => $message]);
    exit;
}

function field(string $key, int $max): string
{
    $value = (string)($_POST[$key] ?? '');
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    $value = trim($value);
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

// Stop spreadsheet apps treating a cell as a formula.
function csvSafe(string $value): string
{
    return preg_match('/^[=+\-@\t\r]/', $value) ? "'" . $value : $value;
}

function recipients(string $root): string
{
    $file = $root . '/private/notify.txt';
    $list = is_file($file) ? (string)file_get_contents($file) : '';
    $valid = array_filter(
        array_map('trim', explode(',', $list)),
        fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL) !== false
    );
    return $valid ? implode(', ', $valid) : FALLBACK_RECIPIENT;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'Method not allowed.');
}

// Hidden field that people never see; bots tend to fill it in.
if (field('website', 200) !== '') {
    fail(400, 'Your request could not be processed.');
}

$name    = field('name', 100);
$email   = field('email', 150);
$company = field('company', 150);
$phone   = field('phone', 30);
$fileKey = field('file', 40);

if (!isset($FILES[$fileKey])) {
    fail(400, 'Unknown file.');
}
if (strlen($name) < 2) {
    fail(422, 'Please enter your name.');
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    fail(422, 'Please enter a valid email address.');
}
if ($company === '') {
    fail(422, 'Please enter your company.');
}
if ($phone !== '' && !preg_match('/^[0-9+() .\-]{5,30}$/', $phone)) {
    fail(422, 'Please enter a valid phone number, or leave it blank.');
}

[$fileName, $label] = $FILES[$fileKey];
$path = $root . '/private/files/' . $fileName;
if (!is_file($path)) {
    fail(500, 'The file is not available right now. Please email ' . FALLBACK_RECIPIENT . '.');
}

if (!is_dir($logDir)) {
    @mkdir($logDir, 0750, true);
}

// Simple per-IP rate limit.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? '');
$rateFile = $logDir . '/rate.json';
$now = time();
$rates = [];
if (is_file($rateFile)) {
    $rates = json_decode((string)@file_get_contents($rateFile), true) ?: [];
}
$key = hash('sha256', $ip);
$recent = array_values(array_filter($rates[$key] ?? [], fn($t) => $t > $now - 3600));
if (count($recent) >= MAX_PER_HOUR) {
    fail(429, 'Too many requests. Please try again later.');
}
$recent[] = $now;
$rates[$key] = $recent;
foreach ($rates as $k => $times) {
    if (!$times || max($times) < $now - 3600) {
        unset($rates[$k]);
    }
}
@file_put_contents($rateFile, json_encode($rates), LOCK_EX);

$userAgent = substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 250);
$referrer  = substr((string)($_SERVER['HTTP_REFERER'] ?? ''), 0, 250);
$time      = gmdate('Y-m-d H:i:s') . ' UTC';

// Log first, so nothing is lost if the email does not arrive.
$logFile = $logDir . '/downloads.csv';
$isNew = !is_file($logFile);
$fh = @fopen($logFile, 'ab');
if ($fh) {
    flock($fh, LOCK_EX);
    if ($isNew) {
        fputcsv($fh, ['Time', 'File', 'Name', 'Email', 'Company', 'Phone', 'IP address', 'Browser', 'Page']);
    }
    fputcsv($fh, array_map('csvSafe', [$time, $label, $name, $email, $company, $phone, $ip, $userAgent, $referrer]));
    flock($fh, LOCK_UN);
    fclose($fh);
}

$subject = 'Website download: ' . $label . ' - ' . $name . ', ' . $company;
$body = "Someone downloaded a file from nchg.co.uk.\n\n"
    . "File:     $label\n"
    . "Name:     $name\n"
    . "Email:    $email\n"
    . "Company:  $company\n"
    . 'Phone:    ' . ($phone !== '' ? $phone : '(not given)') . "\n"
    . "Time:     $time\n"
    . "Page:     $referrer\n"
    . "IP:       $ip\n\n"
    . "Reply to this email to contact them directly.\n";
$headers = implode("\r\n", [
    'From: NCHG website <' . SENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);
@mail(recipients($root), '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . SENDER);

header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="' . $fileName . '"');
header('Content-Length: ' . (string)filesize($path));
readfile($path);
