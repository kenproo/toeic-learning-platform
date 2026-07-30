package com.truong2k4.toeic.modules.auth.entity;

import java.time.Instant;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document("refresh_tokens")
public class RefreshToken {
  @Id
  private String id;

  @Indexed
  private String userId;

  @Indexed(unique = true)
  private String tokenHash;

  @Indexed(expireAfter = "0s")
  private Instant expiresAt;

  private boolean revoked;

  @CreatedDate
  private Instant createdAt;
}
