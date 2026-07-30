package com.truong2k4.toeic.modules.attempt.dto;

import java.util.Map;

/** Public package data only: no correct answer or solution is included. */
public record AttemptQuestionResponse(String questionId, int number, int part, Map<String, Object> content, String selectedOption) {}
