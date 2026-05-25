<?php

namespace App\Observers;

use App\Models\User;

class UserObserver
{
    // give 10 credits to each user upon registration

    public function creating(User $user)
    {
        $user->available_credits = 10;
    }
}
