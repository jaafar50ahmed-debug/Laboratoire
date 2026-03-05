<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('utilisateur_role', function (Blueprint $table) {
            $table->unsignedBigInteger('Utilisateur_id');
            $table->unsignedBigInteger('Role_id');
            
            $table->primary(['Utilisateur_id', 'Role_id']);
            
            $table->foreign('Utilisateur_id')
                  ->references('Id')
                  ->on('utilisateur')
                  ->onDelete('cascade');
                  
            $table->foreign('Role_id')
                  ->references('Role_id')
                  ->on('role')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('utilisateur_role');
    }
};