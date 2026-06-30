<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

use App\Http\Resources\StudentGradeResource;
use App\Services\StudentGradeService;

class StudentGradesController extends Controller
{
    public function __construct(
        private StudentGradeService $studentGradeService
    ) {}

    public function show(int $id): JsonResponse
    {
        $data = $this->studentGradeService->findUserWithGrades($id);

        return (new StudentGradeResource($data))->response();
    }
}
