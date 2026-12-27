<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Dashboard', [
        'workspace' => 'Personal workspace',
        'stats' => [
            ['label' => 'Active projects', 'value' => '08', 'change' => '+2 this week'],
            ['label' => 'Open tasks', 'value' => '24', 'change' => '6 due soon'],
            ['label' => 'Completed', 'value' => '136', 'change' => '+18 this month'],
            ['label' => 'Collaborators', 'value' => '05', 'change' => 'Across 3 teams'],
        ],
        'projects' => [
            ['name' => 'Website redesign', 'category' => 'Design', 'progress' => 78, 'status' => 'In progress', 'due' => 'Jan 08'],
            ['name' => 'Mobile experience', 'category' => 'Product', 'progress' => 46, 'status' => 'In progress', 'due' => 'Jan 14'],
            ['name' => 'API infrastructure', 'category' => 'Engineering', 'progress' => 92, 'status' => 'Review', 'due' => 'Jan 03'],
            ['name' => 'Brand guidelines', 'category' => 'Creative', 'progress' => 100, 'status' => 'Completed', 'due' => 'Dec 22'],
        ],
    ]);
});

Route::get('/health', fn () => response()->json(['status' => 'ok']));


// Temporary deployment diagnostics; remove after asset verification.
Route::get('/__asset-check', function () {
    $manifestPath = public_path('build/manifest.json');
    $manifestExists = is_file($manifestPath);
    $manifest = $manifestExists ? json_decode(file_get_contents($manifestPath), true) : [];
    $rows = [];

    foreach (($manifest ?: []) as $entry => $item) {
        $file = $item['file'] ?? '';
        $css = $item['css'] ?? [];
        $rows[] = [
            'entry' => $entry,
            'file' => $file,
            'exists' => $file !== '' && is_file(public_path('build/'.$file)),
            'css' => array_map(fn ($asset) => [
                'file' => $asset,
                'exists' => is_file(public_path('build/'.$asset)),
            ], $css),
        ];
    }

    $html = '<!doctype html><html><head><title>AetherOS asset check</title></head><body>';
    $html .= '<h1>Manifest '.($manifestExists ? 'FOUND' : 'MISSING').'</h1>';
    foreach ($rows as $row) {
        $html .= '<h2>'.htmlspecialchars($row['entry']).'</h2>';
        $html .= '<h3>'.htmlspecialchars($row['file']).' — '.($row['exists'] ? 'FOUND' : 'MISSING').'</h3>';
        foreach ($row['css'] as $asset) {
            $html .= '<h3>CSS '.htmlspecialchars($asset['file']).' — '.($asset['exists'] ? 'FOUND' : 'MISSING').'</h3>';
        }
    }
    $html .= '</body></html>';

    return response($html)->header('Content-Type', 'text/html; charset=utf-8');
});
