package com.truong2k4.toeic.modules.media.dto;

import jakarta.validation.constraints.*;

/** Storage upload happens through a provider; this endpoint registers its immutable metadata. */
public record RegisterMediaAssetRequest(
  @NotBlank @Size(max = 512) String storageKey,
  @NotBlank @Pattern(regexp = "[a-fA-F0-9]{64}") String checksumSha256,
  @NotBlank @Size(max = 127) String contentType,
  @Positive long byteSize,
  @NotBlank @Size(max = 255) String originalFilename
) {}
