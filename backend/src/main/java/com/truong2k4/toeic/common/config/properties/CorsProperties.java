package com.truong2k4.toeic.common.config.properties;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "app.cors")
public record CorsProperties(
  @NotEmpty List<String> allowedOrigins,
  boolean allowCredentials,
  @Positive long maxAgeSeconds
) {}
