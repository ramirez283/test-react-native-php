<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentGradeResource extends JsonResource
{
    public static $wrap = null;

    public function toArray(Request $request): array
    {
        // Transform the resource into an array with the desired structure TypeScript expects
        return [
            'student' => [
                'id'    => $this->resource['id'],
                'name'  => $this->resource['name'],
                'email' => $this->resource['email'],
            ],
            'courses' => $this->resource['courses']->map(fn ($course) => [
                'id'       => $course['id'],
                'name'     => $course['name'],
                'average'  => $course['average'] !== null ? round((float) $course['average'], 2) : null,
                'activities' => $course['activities']->map(fn ($activity) => [
                    'id'       => $activity['id'],
                    'title'    => $activity['title'],
                    'score'    => $activity['score'] !== null ? (float) $activity['score'] : null,
                    'maxScore' => $activity['maxScore'] !== null ? (float) $activity['maxScore'] : null,
                ]),
            ]),
            'generalAverage' => $this->resource['general_average'] !== null
                ? round((float) $this->resource['general_average'], 2)
                : null,
        ];
    }
}
