<?php

// ============================================================
// app/Models/User.php
// ============================================================

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'secondary_email',
        'phone',
        'grade',
        'password',
        'is_active',
        'image',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = ['image_url'];

    protected $casts = [
        'is_active' => 'boolean',
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // Relations
    public function roles()
    {
        return $this->belongsToMany(Role::class, 'role_user')
                    ->withPivot('assigned_at')
                    ->withTimestamps();
    }

    public function articles()
    {
        return $this->hasMany(Article::class);
    }

    public function groups()
    {
        return $this->belongsToMany(Group::class, 'group_user')
                    ->withPivot('role', 'joined_at');
    }

    public function activities()
    {
        return $this->hasMany(Activity::class);
    }

    // Helper methods
    public function hasRole($roleName)
    {
        return $this->roles()->where('name', $roleName)->exists();
    }

    public function isAdmin()
    {
        return $this->hasRole('admin');
    }

    public function isMember()
    {
        return $this->hasRole('member');
    }

    public function isActive()
    {
        return $this->is_active;
    }

    public function getFullNameAttribute()
    {
        return "{$this->first_name} {$this->last_name}";
    }

    /**
     * URL complète de l'image (utilise le host de la requête pour éviter les erreurs)
     */
    public function getImageUrlAttribute()
    {
        if (!$this->image) {
            return null;
        }
        return url('storage/' . ltrim($this->image, '/'));
    }
}
