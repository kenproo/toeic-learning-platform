package com.truong2k4.toeic.modules.exam.dto;

public record EtsPackageImportResponse(
  String testId,
  String releaseId,
  String examId,
  int questionCount,
  int passageSetCount,
  int solutionCount
) {}
