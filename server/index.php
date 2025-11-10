<?php
require '../vendor/autoload.php';

use Le\PDF417\PDF417;
use Le\PDF417\Renderer\ImageRenderer;

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get user input
    $data = $_POST['data'];
    $columns = intval($_POST['columns']);
    $errorCorrection = intval($_POST['errorCorrection']);

    // Initialize the PDF417 generator
    $pdf417 = new PDF417();

    // Set user-defined columns and error correction level
    $pdf417->setColumns($columns);
    $pdf417->setSecurityLevel($errorCorrection);

    // Encode the data
    $barcodeData = $pdf417->encode($data);

    // Initialize the image renderer with default settings
    $imageRenderer = new ImageRenderer([
        'format' => 'png',
        'quality' => 90,
        'scale' => 3,
        'ratio' => 3,
        'padding' => 20,
        'color' => '#000000',
        'bgColor' => '#ffffff',
    ]);

    // Render and encode the barcode image to PNG format
    $image = $imageRenderer->render($barcodeData);
    $base64Image = base64_encode($image->encode('png'));

    // Return JSON response with base64 image data
    echo json_encode([
        'success' => 'yes',
       
        'image' => $base64Image,
    ]);
} else {
    echo json_encode(['error' => 'Invalid request method.']);
}
?>
