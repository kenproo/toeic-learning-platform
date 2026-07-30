package com.truong2k4.toeic.modules.attempt.entity;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** A learner's immutable-release exam session. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_attempts")
public class ExamAttempt {
  @Id private String id;
  @Indexed private String userId;
  @Indexed private String examId;
  @Indexed private String releaseId;
  private AttemptStatus status;
  private int totalQuestions;
  private int answeredQuestions;
  private Instant startedAt;
  private Instant expiresAt;
  private Instant submittedAt;
  @CreatedDate private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
}
