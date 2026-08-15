<?php

$payload = json_encode([
    'resume_id' => 1,
    'resume_text' => 'John Doe is a fresh graduate with experience in web development. He has skills in PHP, Laravel, MySQL, JavaScript, React, HTML, CSS, and Python. He developed web-based information systems and completed an internship where he worked on software development and database management.'
]);

$ch = curl_init('http://127.0.0.1:8001/api/analyze-resume');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json'
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "HTTP Code: $httpCode\n";
echo "Response Body:\n$response\n";
