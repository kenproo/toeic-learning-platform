package com.truong2k4.toeic.modules.exam.entity;

import java.time.Instant;
import java.util.Map;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** Immutable imported content release. The source contract is retained as structured data. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_releases")
public class ExamRelease {
  @Id private String id;
  @Indexed private String testId;
  private Map<String, Object> test;
  private String status;
  private String importedBy;
  private Instant importedAt;
}
