<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    protected $fillable = [
        'nom','prenom','email','telephone','ville','pays',
        'destinataire','sujet','message','status','lu_at','traite_par','reponse'
    ];

    protected $appends = ['name','phone','is_treated'];

    public function getNameAttribute() {
        return $this->nom . ' ' . $this->prenom;
    }

    public function getPhoneAttribute() {
        return $this->telephone;
    }

    public function getIsTreatedAttribute() {
        return $this->status === 'traite';
    }
}
