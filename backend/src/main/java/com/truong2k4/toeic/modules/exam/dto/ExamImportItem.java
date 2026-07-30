package com.truong2k4.toeic.modules.exam.dto;

import com.truong2k4.toeic.modules.exam.entity.ExamStatus;
import com.truong2k4.toeic.modules.exam.entity.ExamType;
import java.util.List;

public record ExamImportItem(String title, String slug, String description, ExamType examType, Integer durationMinutes, Integer totalQuestions, ExamStatus status, String thumbnailUrl, List<String> questionGroupIds) {}
