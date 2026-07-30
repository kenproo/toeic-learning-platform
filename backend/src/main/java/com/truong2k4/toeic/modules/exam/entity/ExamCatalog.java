package com.truong2k4.toeic.modules.exam.entity;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/** Stable identity of an imported exam and the release available to learners. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("exam_catalog")
public class ExamCatalog {
  @Id private String id;
  private String activeReleaseId;
  private Instant updatedAt;
}
