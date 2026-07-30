package com.truong2k4.toeic.modules.result.service;

import com.truong2k4.toeic.common.exception.*;
import com.truong2k4.toeic.modules.attempt.entity.ExamAttempt;
import com.truong2k4.toeic.modules.exam.entity.*;
import com.truong2k4.toeic.modules.exam.repository.*;
import com.truong2k4.toeic.modules.result.dto.ExamResultResponse;
import com.truong2k4.toeic.modules.result.entity.ExamResult;
import com.truong2k4.toeic.modules.result.mapper.ExamResultMapper;
import com.truong2k4.toeic.modules.result.repository.ExamResultRepository;
import java.time.*;
import java.util.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

/** Owns answer-key access and score calculation; attempt lifecycle stays outside this service. */
@Service
@RequiredArgsConstructor
public class ResultService {
  public record ScoredAttempt(ExamResult result, Map<Integer, Integer> attemptedByPart) {}
  private final ExamQuestionRepository questions;
  private final ExamSolutionRepository solutions;
  private final ExamResultRepository results;
  private final ExamResultMapper mapper;
  private final Clock clock;

  public ScoredAttempt score(ExamAttempt attempt, String userId, Map<String, String> selected) {
    List<ExamQuestion> releaseQuestions = questions.findByReleaseIdOrderByNumberAsc(attempt.getReleaseId());
    Map<String, ExamSolution> key = new HashMap<>(); solutions.findByReleaseId(attempt.getReleaseId()).forEach(solution -> key.put(solution.getQuestionId(), solution));
    if (releaseQuestions.isEmpty() || key.size() != releaseQuestions.size()) throw new ConflictException("EXAM_SOLUTION_NOT_READY", "Đề thi chưa có đáp án đầy đủ để chấm điểm");
    Map<String, Integer> correctByPart = new HashMap<>(); Map<Integer, Integer> attemptedByPart = new HashMap<>(); int correct = 0;
    for (ExamQuestion question : releaseQuestions) {
      attemptedByPart.merge(question.getPart(), 1, Integer::sum);
      if (key.get(question.getQuestionId()).getCorrectAnswer().equals(selected.get(question.getQuestionId()))) { correct++; correctByPart.merge("PART_" + question.getPart(), 1, Integer::sum); }
    }
    Instant now = clock.instant();
    ExamResult result = results.save(ExamResult.builder().attemptId(attempt.getId()).userId(userId).correctAnswers(correct).totalQuestions(releaseQuestions.size())
      .readingCorrectAnswers(correctByPart.entrySet().stream().filter(entry -> Integer.parseInt(entry.getKey().substring(5)) >= 5).mapToInt(Map.Entry::getValue).sum())
      .correctByPart(Map.copyOf(correctByPart)).calculatedAt(now).build());
    return new ScoredAttempt(result, Map.copyOf(attemptedByPart));
  }

  public ExamResultResponse responseForAttempt(String attemptId) { return mapper.toResponse(results.findByAttemptId(attemptId).orElseThrow(() -> new ResourceNotFoundException("Attempt chưa có kết quả"))); }
  public ExamResultResponse response(ExamResult result) { return mapper.toResponse(result); }
}
