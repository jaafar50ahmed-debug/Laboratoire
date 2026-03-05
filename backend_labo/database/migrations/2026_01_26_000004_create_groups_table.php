<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('groupe', function (Blueprint $table) {
            $table->id('Group_id');
            $table->unsignedBigInteger('Projet_id');
            $table->timestamp('Created_at')->useCurrent();
            
            $table->foreign('Projet_id')
                  ->references('Projet_id')
                  ->on('projet')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('groupe');
    }
};