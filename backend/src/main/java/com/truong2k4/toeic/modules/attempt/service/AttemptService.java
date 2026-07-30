package com.truong2k4.toeic.modules.attempt.service;

import com.truong2k4.toeic.common.exception.*;
import com.truong2k4.toeic.modules.attempt.dto.*;
import com.truong2k4.toeic.modules.attempt.entity.*;
import com.truong2k4.toeic.modules.attempt.mapper.AttemptMapper;
import com.truong2k4.toeic.modules.attempt.repository.*;
import com.truong2k4.toeic.modules.exam.entity.*;
import com.truong2k4.toeic.modules.exam.repository.*;
import com.truong2k4.toeic.modules.progress.service.ProgressService;
import com.truong2k4.toeic.modules.result.dto.ExamResultResponse;
import com.truong2k4.toeic.modules.result.service.ResultService;
import java.time.*;
import java.util.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AttemptService {
  private final ExamRepository exams;
  private final ExamCatalogRepository catalogs;
  private final ExamQuestionRepository questions;
  private final ExamAttemptRepository attempts;
  private final AttemptAnswerRepository answers;
  private final AttemptMapper attemptMapper;
  private final ResultService resultService;
  private final ProgressService progressService;
  private final Clock clock;

  public AttemptResponse start(String examId, String userId) {
    Exam exam = exams.findById(examId).filter(value -> value.getStatus() == ExamStatus.PUBLISHED).orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đề thi đã xuất bản"));
    ExamCatalog catalog = catalogs.findById(exam.getSlug()).orElseThrow(() -> new ConflictException("EXAM_CONTENT_NOT_READY", "Đề thi chưa có nội dung sẵn sàng làm bài"));
    long count = questions.countByReleaseId(catalog.getActiveReleaseId());
    if (count == 0) throw new ConflictException("EXAM_CONTENT_NOT_READY", "Release đề thi chưa có câu hỏi");
    Instant now = clock.instant();
    ExamAttempt attempt = attempts.save(ExamAttempt.builder().userId(userId).examId(examId).releaseId(catalog.getActiveReleaseId()).status(AttemptStatus.IN_PROGRESS)
      .totalQuestions(Math.toIntExact(count)).answeredQuestions(0).startedAt(now).expiresAt(now.plus(Duration.ofMinutes(exam.getDurationMinutes()))).build());
    return attemptMapper.toResponse(attempt);
  }

  public AttemptResponse get(String attemptId, String userId) { return attemptMapper.toResponse(owned(attemptId, userId)); }

  public List<AttemptQuestionResponse> questions(String attemptId, String userId) {
    ExamAttempt attempt = active(owned(attemptId, userId));
    Map<String, String> selected = new HashMap<>();
    answers.findByAttemptId(attempt.getId()).forEach(answer -> selected.put(answer.getQuestionId(), answer.getSelectedOption()));
    return questions.findByReleaseIdOrderByNumberAsc(attempt.getReleaseId()).stream()
      .map(question -> new AttemptQuestionResponse(question.getQuestionId(), question.getNumber(), question.getPart(), question.getQuestion(), selected.get(question.getQuestionId()))).toList();
  }

  public AttemptResponse answer(String attemptId, String questionId, AnswerRequest request, String userId) {
    ExamAttempt attempt = active(owned(attemptId, userId));
    ExamQuestion question = questions.findByReleaseIdAndQuestionId(attempt.getReleaseId(), questionId).orElseThrow(() -> new ResourceNotFoundException("Câu hỏi không thuộc attempt này"));
    if (!containsOption(question.getQuestion(), request.selectedOption())) throw new BusinessException("INVALID_ANSWER_OPTION", "Đáp án không tồn tại trong câu hỏi");
    AttemptAnswer answer = answers.findByAttemptIdAndQuestionId(attemptId, questionId).orElseGet(() -> AttemptAnswer.builder().attemptId(attemptId).questionId(questionId).build());
    answer.setSelectedOption(request.selectedOption()); answer.setAnsweredAt(clock.instant()); answers.save(answer);
    attempt.setAnsweredQuestions(Math.toIntExact(answers.countByAttemptId(attemptId))); attempts.save(attempt);
    return attemptMapper.toResponse(attempt);
  }

  public SubmitAttemptResponse submit(String attemptId, String userId) {
    ExamAttempt attempt = owned(attemptId, userId);
    if (attempt.getStatus() == AttemptStatus.SUBMITTED) return existingSubmission(attempt);
    active(attempt);
    Map<String, String> selected = new HashMap<>(); answers.findByAttemptId(attemptId).forEach(answer -> selected.put(answer.getQuestionId(), answer.getSelectedOption()));
    ResultService.ScoredAttempt scored = resultService.score(attempt, userId, selected);
    Instant now = clock.instant();
    attempt.setStatus(AttemptStatus.SUBMITTED); attempt.setSubmittedAt(now); attempt.setAnsweredQuestions(selected.size()); attempts.save(attempt);
    int elapsed = (int) Math.max(0, Duration.between(attempt.getStartedAt(), now).toSeconds());
    progressService.recordSubmission(userId, scored.result(), elapsed, scored.attemptedByPart());
    return new SubmitAttemptResponse(attemptMapper.toResponse(attempt), resultService.response(scored.result()));
  }

  public ExamResultResponse result(String attemptId, String userId) {
    owned(attemptId, userId);
    return resultService.responseForAttempt(attemptId);
  }

  private SubmitAttemptResponse existingSubmission(ExamAttempt attempt) { return new SubmitAttemptResponse(attemptMapper.toResponse(attempt), resultService.responseForAttempt(attempt.getId())); }
  private ExamAttempt owned(String id, String userId) { ExamAttempt attempt = attempts.findById(id).orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy attempt")); if (!attempt.getUserId().equals(userId)) throw new ForbiddenException("Bạn không có quyền truy cập attempt này"); return attempt; }
  private ExamAttempt active(ExamAttempt attempt) { if (attempt.getStatus() != AttemptStatus.IN_PROGRESS) throw new ConflictException("ATTEMPT_NOT_ACTIVE", "Attempt không còn ở trạng thái làm bài"); if (!attempt.getExpiresAt().isAfter(clock.instant())) { attempt.setStatus(AttemptStatus.EXPIRED); attempts.save(attempt); throw new ConflictException("ATTEMPT_EXPIRED", "Đã hết thời gian làm bài"); } return attempt; }
  @SuppressWarnings("unchecked") private boolean containsOption(Map<String, Object> question, String option) { Object raw = question.get("options"); return raw instanceof List<?> options && options.stream().anyMatch(item -> item instanceof Map<?, ?> map && option.equals(map.get("label"))); }
}
