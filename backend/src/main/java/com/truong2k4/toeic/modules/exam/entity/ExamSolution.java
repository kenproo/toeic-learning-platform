package com.truong2k4.toeic.modules.exam.entity;

import java.time.Instant;
import java.util.Map;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** Server-only answer key. No public DTO may expose this entity. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_solutions")
public class ExamSolution {
  @Id private String id;
  @Indexed private String testId;
  @Indexed private String releaseId;
  private String questionId;
  private int number;
  private int part;
  private String correctAnswer;
  private Map<String, Object> solution;
  private Instant importedAt;
}
