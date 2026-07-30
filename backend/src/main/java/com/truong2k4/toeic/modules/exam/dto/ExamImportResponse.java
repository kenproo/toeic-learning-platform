package com.truong2k4.toeic.modules.exam.dto;

import java.util.List;

public record ExamImportResponse(int importedCount, List<ExamResponse> importedExams) {}
