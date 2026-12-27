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
