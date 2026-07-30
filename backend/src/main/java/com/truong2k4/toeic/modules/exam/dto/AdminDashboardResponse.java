package com.truong2k4.toeic.modules.exam.dto;

import java.util.List;

public record AdminDashboardResponse(long totalExams, long publishedExams, long draftExams, List<ExamResponse> recentExams) {}
