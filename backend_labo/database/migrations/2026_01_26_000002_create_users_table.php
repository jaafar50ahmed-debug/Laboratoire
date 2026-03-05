<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('utilisateur', function (Blueprint $table) {
            $table->id('Id');
            $table->string('Nom', 100);
            $table->string('Prenom', 100);
            $table->string('Email_1', 150)->unique();
            $table->string('Email_2', 150)->unique()->nullable();
            $table->string('Num_tel', 20);
            $table->string('Grade', 50);
            $table->string('Password', 255);
            $table->boolean('Is_active')->default(0);
            $table->timestamp('Created_at')->useCurrent();
            $table->timestamp('Updated_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('utilisateur');
    }
};