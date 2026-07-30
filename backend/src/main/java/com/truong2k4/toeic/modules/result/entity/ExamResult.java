package com.truong2k4.toeic.modules.result.entity;

import java.time.Instant;
import java.util.Map;
import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** Calculated once for a submitted attempt; scores are never recomputed from mutable catalogue data. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_results")
public class ExamResult {
  @Id private String id;
  @Indexed(unique = true) private String attemptId;
  @Indexed private String userId;
  private int correctAnswers;
  private int totalQuestions;
  private Integer listeningCorrectAnswers;
  private Integer readingCorrectAnswers;
  private Integer listeningScore;
  private Integer readingScore;
  private Integer totalScore;
  @Builder.Default private Map<String, Integer> correctByPart = Map.of();
  private Instant calculatedAt;
  @CreatedDate private Instant createdAt;
}
