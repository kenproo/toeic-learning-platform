package com.truong2k4.toeic.modules.progress.entity;

import java.time.Instant;
import java.util.Map;
import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** Denormalized, bounded dashboard read model. Source of truth remains attempts/results. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("user_progress")
public class UserProgress {
  @Id private String id;
  @Indexed(unique = true) private String userId;
  private int completedTests;
  private int totalStudySeconds;
  private int currentStreakDays;
  private int longestStreakDays;
  @Builder.Default private Map<String, SkillProgress> skills = Map.of();
  private Instant lastActivityAt;
  @CreatedDate private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
}
