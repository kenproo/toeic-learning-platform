package com.truong2k4.toeic.modules.media.entity;

import java.time.Instant;
import lombok.*;
import org.springframework.data.annotation.*;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/** Metadata only; bytes belong in object storage or GridFS, never a normal document field. */
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document("media_assets")
public class MediaAsset {
  @Id private String id;
  @Indexed(unique = true) private String storageKey;
  @Indexed private String checksumSha256;
  private String contentType;
  private long byteSize;
  private String originalFilename;
  private String createdBy;
  private MediaAssetStatus status;
  @CreatedDate private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
}
