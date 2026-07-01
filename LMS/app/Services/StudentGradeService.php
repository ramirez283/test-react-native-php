<?php

namespace App\Services;

use App\Repositories\UserRepository;

class StudentGradeService
{
    public function __construct(
        private UserRepository $userRepository,
    )
    {}

    public function findUserWithGrades(int $id): array
    {
        // Find the user by ID
        $user = $this->userRepository->find($id);

        // Load the user's courses, activities, and grades
        $student = $this->userRepository->findWithGrades($user);

        // Transform the data into the desired structure
        $courses = $student->courses->map(function ($course) {

            // For each course, map its activities and calculate the average score
            $activities = $course->activities->map(function ($activity) {
                $grade = $activity->grades->first();

                return [
                    'id'       => $activity->id,
                    'title'    => $activity->title,
                    'score'    => $grade?->score,
                    'maxScore' => $activity->max_score,
                ];
            });

            // Calculate the average score for the course
            $average = $activities->avg('score');

            return [
                'id'         => $course->id,
                'name'       => $course->name,
                'activities' => $activities,
                'average'    => $average,
            ];
        });

        // Return the structured data including student info, courses, and general average
        return [
            'id'              => $student->id,
            'name'            => $student->name,
            'email'           => $student->email,
            'courses'         => $courses,
            'general_average' => $courses->avg('average'),
        ];
    }
}