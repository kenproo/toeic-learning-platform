package com.truong2k4.toeic.modules.media.dto;

import com.truong2k4.toeic.modules.media.entity.MediaAssetStatus;
import java.time.Instant;

public record MediaAssetResponse(String id, String storageKey, String contentType, long byteSize, String originalFilename, MediaAssetStatus status, Instant createdAt) {}
