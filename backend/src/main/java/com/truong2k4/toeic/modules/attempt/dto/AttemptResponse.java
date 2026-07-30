package com.truong2k4.toeic.modules.attempt.dto;

import com.truong2k4.toeic.modules.attempt.entity.AttemptStatus;
import java.time.Instant;

public record AttemptResponse(String id, String examId, String releaseId, AttemptStatus status, int totalQuestions, int answeredQuestions, Instant startedAt, Instant expiresAt, Instant submittedAt) {}
