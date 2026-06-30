<?php

namespace App\Repositories;

use App\Models\User;

class UserRepository
{
    public function find(int $id): User
    {
        return User::findOrFail($id);
    }

    public function findWithGrades(User $user): User
    {
        return $user->load([
            'courses.activities.grades' => fn($q) => $q->where('user_id', $user->id),
        ]);

    }
}