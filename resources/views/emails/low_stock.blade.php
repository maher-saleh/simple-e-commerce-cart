<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Low Stock Alert</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body {
            margin: 0;
            background-color: #f3f4f6;
            font-family: 'Inter', -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            color: #111827;
        }
        .container {
            max-width: 520px;
            margin: 2rem auto;
            border-radius: 1rem;
            overflow: hidden;
        }
        .header {
            text-align: center;
            padding: 1.75rem;
        }
        .header h1 {
            font-size: 1.5rem;
            font-weight: 700;
            margin: 0;
        }
        .body {
            padding: 2rem;
        }
        .body p {
            font-size: 1rem;
            margin-bottom: 1rem;
        }
        .body span {
            font-weight: 600;
        }
        .highlight {
            color: #dc2626;
            font-weight: 700;
        }
        .footer {
            background: #f9fafb;
            text-align: center;
            font-size: 0.75rem;
            color: #6b7280;
            padding: 1rem;
            border-top: 1px solid #e5e7eb;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Low Stock Alert</h1>
        </div>
        <div class="body">
            <p><span>Product:</span> {{ $product->name }}</p>
            <p><span>Current Stock:</span> <span class="highlight">{{ $product->stock_quantity }}</span></p>
            <p style="color:#6b7280;">Please restock this item soon to avoid running out.</p>
        </div>
        <div class="footer">
            Automatically generated notification by Simple E-commerce App
        </div>
    </div>
</body>
</html>
