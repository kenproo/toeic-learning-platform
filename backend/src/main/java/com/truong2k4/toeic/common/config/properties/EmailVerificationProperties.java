package com.truong2k4.toeic.common.config.properties;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Positive;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "app.email-verification")
public record EmailVerificationProperties(
  boolean enabled,
  @Email String from,
  @Positive long codeMinutes,
  @Positive long resendCooldownSeconds
) {}
