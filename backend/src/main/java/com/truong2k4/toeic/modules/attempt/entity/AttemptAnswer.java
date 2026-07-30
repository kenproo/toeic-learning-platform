package com.truong2k4.toeic.modules.attempt.entity;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

/** One latest answer per question in an attempt; correctness is assigned at submission. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("attempt_answers")
@CompoundIndex(name = "attempt_question_unique", def = "{'attemptId': 1, 'questionId': 1}", unique = true)
public class AttemptAnswer {
  @Id private String id;
  private String attemptId;
  private String questionId;
  private String selectedOption;
  private Boolean correct;
  private Instant answeredAt;
  @CreatedDate private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
}
