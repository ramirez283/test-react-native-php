<?php

namespace Database\Seeders;

use App\Models\Activity;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Grade;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::factory()->count(30)->create();
        $courses = Course::factory()->count(10)->create();
        $userIds = $users->pluck('id');

        $enrolledUsersByCourse = [];
        $activitiesByCourse = [];

        foreach ($courses as $course) {
            $selectedUserIds = $userIds->shuffle()->take(10)->values();

            foreach ($selectedUserIds as $userId) {
                Enrollment::factory()->create([
                    'user_id' => $userId,
                    'course_id' => $course->id,
                    'enrolled_at' => fake()->dateTimeBetween('-6 months', 'now'),
                ]);
            }

            $enrolledUsersByCourse[$course->id] = $selectedUserIds;
            $activitiesByCourse[$course->id] = Activity::factory()
                ->count(5)
                ->create([
                    'course_id' => $course->id,
                ]);
        }

        foreach ($courses as $course) {
            $enrolledUserIds = $enrolledUsersByCourse[$course->id];

            foreach ($activitiesByCourse[$course->id]->take(3) as $activity) {
                foreach ($enrolledUserIds as $userId) {
                    Grade::factory()->create([
                        'activity_id' => $activity->id,
                        'user_id' => $userId,
                        'score' => fake()->randomFloat(2, 60, 100),
                    ]);
                }
            }
        }
    }
}
