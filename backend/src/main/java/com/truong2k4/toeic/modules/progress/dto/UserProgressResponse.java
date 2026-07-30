package com.truong2k4.toeic.modules.progress.dto;

import java.time.Instant;
import java.util.Map;

public record UserProgressResponse(int completedTests, int totalStudySeconds, int currentStreakDays, int longestStreakDays, Map<String, SkillProgressResponse> skills, Instant lastActivityAt) {}
