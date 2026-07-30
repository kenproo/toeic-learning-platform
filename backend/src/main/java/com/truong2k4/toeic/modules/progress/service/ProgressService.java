package com.truong2k4.toeic.modules.progress.service;

import com.truong2k4.toeic.modules.progress.dto.UserProgressResponse;
import com.truong2k4.toeic.modules.progress.entity.*;
import com.truong2k4.toeic.modules.progress.mapper.ProgressMapper;
import com.truong2k4.toeic.modules.progress.repository.UserProgressRepository;
import com.truong2k4.toeic.modules.result.entity.ExamResult;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProgressService {
  private final UserProgressRepository progressRepository;
  private final ProgressMapper mapper;
  private final Clock clock;

  public UserProgressResponse overview(String userId) {
    return mapper.toResponse(progressRepository.findByUserId(userId).orElseGet(() -> UserProgress.builder().userId(userId).build()));
  }

  public void recordSubmission(String userId, ExamResult result, int elapsedSeconds, Map<Integer, Integer> attemptedByPart) {
    Instant now = clock.instant();
    UserProgress progress = progressRepository.findByUserId(userId).orElseGet(() -> UserProgress.builder().userId(userId).build());
    progress.setCompletedTests(progress.getCompletedTests() + 1);
    progress.setTotalStudySeconds(progress.getTotalStudySeconds() + Math.max(0, elapsedSeconds));
    progress.setSkills(updateSkills(progress.getSkills(), result.getCorrectByPart(), attemptedByPart, now));
    updateStreak(progress, now);
    progress.setLastActivityAt(now);
    progressRepository.save(progress);
  }

  private Map<String, SkillProgress> updateSkills(Map<String, SkillProgress> existing, Map<String, Integer> correctByPart, Map<Integer, Integer> attemptedByPart, Instant now) {
    Map<String, SkillProgress> skills = new HashMap<>(existing == null ? Map.of() : existing);
    attemptedByPart.forEach((part, attempted) -> {
      String key = "PART_" + part;
      SkillProgress current = skills.getOrDefault(key, new SkillProgress());
      int correct = correctByPart.getOrDefault(key, 0);
      current.setAttemptedQuestions(current.getAttemptedQuestions() + attempted);
      current.setCorrectAnswers(current.getCorrectAnswers() + correct);
      current.setAccuracyPercent(current.getAttemptedQuestions() == 0 ? 0 : Math.round(current.getCorrectAnswers() * 100f / current.getAttemptedQuestions()));
      current.setLastPracticedAt(now);
      skills.put(key, current);
    });
    return Map.copyOf(skills);
  }

  private void updateStreak(UserProgress progress, Instant now) {
    if (progress.getLastActivityAt() == null) { progress.setCurrentStreakDays(1); progress.setLongestStreakDays(Math.max(1, progress.getLongestStreakDays())); return; }
    long days = ChronoUnit.DAYS.between(progress.getLastActivityAt().atZone(ZoneOffset.UTC).toLocalDate(), now.atZone(ZoneOffset.UTC).toLocalDate());
    if (days == 1) progress.setCurrentStreakDays(progress.getCurrentStreakDays() + 1);
    else if (days > 1) progress.setCurrentStreakDays(1);
    progress.setLongestStreakDays(Math.max(progress.getLongestStreakDays(), progress.getCurrentStreakDays()));
  }
}
