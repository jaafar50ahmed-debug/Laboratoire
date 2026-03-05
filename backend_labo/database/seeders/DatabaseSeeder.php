<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Désactiver les vérifications de clés étrangères
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');

        // Vider les tables
        DB::table('role_user')->truncate();
        DB::table('group_user')->truncate();
        DB::table('activities')->truncate();
        DB::table('articles')->truncate();
        DB::table('groups')->truncate();
        DB::table('roles')->truncate();
        DB::table('users')->truncate();
        DB::table('projects')->truncate();

        // Réactiver les vérifications de clés étrangères
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // ========== PROJECTS ==========
        $projectAlpha = DB::table('projects')->insertGetId([
            'name' => 'Projet Alpha',
            'description' => 'Étude sur les matériaux composites',
            'status' => 'active',
            'start_date' => '2025-10-01',
            'end_date' => '2026-09-30',
            'created_at' => '2025-10-01 07:00:00',
            'updated_at' => '2025-12-01 09:00:00',
        ]);

        $projectBeta = DB::table('projects')->insertGetId([
            'name' => 'Projet Beta',
            'description' => 'Prototype d\'instrumentation',
            'status' => 'draft',
            'start_date' => null,
            'end_date' => null,
            'created_at' => '2025-11-15 13:20:00',
            'updated_at' => '2025-11-15 13:20:00',
        ]);

        // ========== USERS ==========
        $userAhmed = DB::table('users')->insertGetId([
            'first_name' => 'Ahmed',
            'last_name' => 'Ben',
            'email' => 'ahmed@example.com',
            'secondary_email' => null,
            'phone' => '21612345678',
            'grade' => 'Chercheur',
            'password' => Hash::make('password123'),
            'is_active' => 1,
            'created_at' => '2025-12-01 11:00:00',
            'updated_at' => '2025-12-01 11:00:00',
        ]);

        $userSana = DB::table('users')->insertGetId([
            'first_name' => 'Sana',
            'last_name' => 'Trabelsi',
            'email' => 'sana@example.com',
            'secondary_email' => null,
            'phone' => '21687654321',
            'grade' => 'Technicien',
            'password' => Hash::make('password123'),
            'is_active' => 1,
            'created_at' => '2025-12-02 08:30:00',
            'updated_at' => '2025-12-02 08:30:00',
        ]);

        // ========== ROLES ==========
        $roleAdmin = DB::table('roles')->insertGetId([
            'name' => 'admin',
            'description' => 'Accès administrateur',
            'created_at' => '2025-12-01 11:00:00',
            'updated_at' => '2025-12-01 11:00:00',
        ]);

        $roleMember = DB::table('roles')->insertGetId([
            'name' => 'member',
            'description' => 'Membre standard',
            'created_at' => '2025-12-01 11:00:00',
            'updated_at' => '2025-12-01 11:00:00',
        ]);

        // ========== GROUPS ==========
        $groupAlpha = DB::table('groups')->insertGetId([
            'project_id' => $projectAlpha,
            'name' => 'Groupe Alpha',
            'description' => 'Équipe principale du projet Alpha',
            'created_at' => '2025-10-02 08:00:00',
            'updated_at' => '2025-10-02 08:00:00',
        ]);

        $groupTransversal = DB::table('groups')->insertGetId([
            'project_id' => null,
            'name' => 'Groupe Transversal',
            'description' => 'Groupe non lié à un projet pour l\'instant',
            'created_at' => '2025-11-20 10:00:00',
            'updated_at' => '2025-11-20 10:00:00',
        ]);

        // ========== ARTICLES ==========
        DB::table('articles')->insert([
            'title' => 'Premiers résultats sur composites',
            'content' => 'Résumé des tests initiaux...',
            'user_id' => $userAhmed,
            'published_at' => '2025-12-10 08:00:00',
            'created_at' => '2025-12-10 07:00:00',
            'updated_at' => '2025-12-10 07:00:00',
        ]);

        // ========== ACTIVITIES ==========
        DB::table('activities')->insert([
            [
                'user_id' => $userAhmed,
                'type' => 'login',
                'details' => 'Connexion réussie depuis IP 192.0.2.1',
                'created_at' => '2025-12-01 11:05:00',
            ],
            [
                'user_id' => $userSana,
                'type' => 'update_profile',
                'details' => 'Mise à jour du numéro de téléphone',
                'created_at' => '2025-12-02 08:45:00',
            ],
        ]);

        // ========== ROLE_USER (Pivot) ==========
        DB::table('role_user')->insert([
            [
                'user_id' => $userAhmed,
                'role_id' => $roleAdmin,
                'assigned_at' => '2025-12-01 11:00:00',
            ],
            [
                'user_id' => $userSana,
                'role_id' => $roleMember,
                'assigned_at' => '2025-12-02 08:30:00',
            ],
        ]);

        // ========== GROUP_USER (Pivot) ==========
        DB::table('group_user')->insert([
            [
                'group_id' => $groupAlpha,
                'user_id' => $userAhmed,
                'role' => 'leader',
                'joined_at' => '2025-10-02 08:00:00',
            ],
            [
                'group_id' => $groupAlpha,
                'user_id' => $userSana,
                'role' => 'member',
                'joined_at' => '2025-10-05 09:00:00',
            ],
        ]);

        $this->command->info('✅ Database seeded successfully!');
    }
}