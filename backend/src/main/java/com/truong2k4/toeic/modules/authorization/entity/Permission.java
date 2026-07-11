package com.truong2k4.toeic.modules.authorization.entity;
import java.time.Instant; import lombok.*; import org.springframework.data.annotation.*; import org.springframework.data.mongodb.core.index.Indexed; import org.springframework.data.mongodb.core.mapping.Document;
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor @Document("permissions") public class Permission { @Id private String id; @Indexed(unique=true) private String name; private String description; @CreatedDate private Instant createdAt; @LastModifiedDate private Instant updatedAt; }
