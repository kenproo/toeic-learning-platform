package com.truong2k4.toeic.modules.media.repository;

import com.truong2k4.toeic.modules.media.entity.MediaAsset;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface MediaAssetRepository extends MongoRepository<MediaAsset, String> {
  Optional<MediaAsset> findByStorageKey(String storageKey);
  Optional<MediaAsset> findByChecksumSha256(String checksumSha256);
}
