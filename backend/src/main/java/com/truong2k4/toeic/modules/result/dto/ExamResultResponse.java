package com.truong2k4.toeic.modules.result.dto;

import java.time.Instant;
import java.util.Map;

public record ExamResultResponse(String id, String attemptId, int correctAnswers, int totalQuestions, Integer listeningCorrectAnswers, Integer readingCorrectAnswers, Integer listeningScore, Integer readingScore, Integer totalScore, Map<String, Integer> correctByPart, Instant calculatedAt) {}
