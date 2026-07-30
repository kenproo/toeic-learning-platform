package com.truong2k4.toeic.modules.attempt.dto;

import com.truong2k4.toeic.modules.result.dto.ExamResultResponse;

public record SubmitAttemptResponse(AttemptResponse attempt, ExamResultResponse result) {}
