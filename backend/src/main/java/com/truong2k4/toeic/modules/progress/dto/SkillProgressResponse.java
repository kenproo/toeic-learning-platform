package com.truong2k4.toeic.modules.progress.dto;

import java.time.Instant;

public record SkillProgressResponse(int attemptedQuestions, int correctAnswers, int accuracyPercent, Instant lastPracticedAt) {}
