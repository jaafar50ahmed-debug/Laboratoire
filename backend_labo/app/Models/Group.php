<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Group extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'name',
        'description',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public function users()
    {
        return $this->belongsToMany(User::class, 'group_user')
                    ->withPivot('role', 'joined_at');
    }

    public function addMember(User $user, $role = 'member')
    {
        return $this->users()->attach($user->id, [
            'role' => $role,
            'joined_at' => now()
        ]);
    }

    public function removeMember(User $user)
    {
        return $this->users()->detach($user->id);
    }
}