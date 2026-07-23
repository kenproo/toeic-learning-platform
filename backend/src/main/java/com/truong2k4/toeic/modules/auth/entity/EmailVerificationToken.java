package com.truong2k4.toeic.modules.auth.entity;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document("email_verification_tokens")
public class EmailVerificationToken {
  @Id private String id;
  @Indexed(unique = true) private String email;
  private String tokenHash;
  private int failedAttempts;
  private Instant sentAt;
  @Indexed(expireAfter = "0s") private Instant expiresAt;
}
