package com.truong2k4.toeic.modules.progress.entity;

import java.time.Instant;
import lombok.*;

/** Embedded aggregate used by UserProgress; it is not independently persisted. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class SkillProgress {
  private int attemptedQuestions;
  private int correctAnswers;
  private int accuracyPercent;
  private Instant lastPracticedAt;
}
