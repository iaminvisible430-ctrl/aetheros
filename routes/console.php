<?php

use Illuminate\\Support\\Facades\\Artisan;

Artisan::command('aetheros:about', function () {
    $this->comment('AetherOS workspace application');
})->purpose('Display AetherOS application information');