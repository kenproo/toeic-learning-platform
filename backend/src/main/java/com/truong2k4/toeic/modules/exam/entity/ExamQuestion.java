package com.truong2k4.toeic.modules.exam.entity;

import java.time.Instant;
import java.util.Map;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_questions")
public class ExamQuestion {
  @Id private String id;
  @Indexed private String testId;
  @Indexed private String releaseId;
  private String questionId;
  private int number;
  private int part;
  private Map<String, Object> question;
  private Instant importedAt;
}
