package com.truong2k4.toeic.modules.media.service;

import com.truong2k4.toeic.common.exception.*;
import com.truong2k4.toeic.modules.media.dto.*;
import com.truong2k4.toeic.modules.media.entity.*;
import com.truong2k4.toeic.modules.media.mapper.MediaAssetMapper;
import com.truong2k4.toeic.modules.media.repository.MediaAssetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service @RequiredArgsConstructor
public class MediaAssetService {
  private final MediaAssetRepository assets; private final MediaAssetMapper mapper;
  public MediaAssetResponse register(RegisterMediaAssetRequest request, String userId) {
    if (assets.findByStorageKey(request.storageKey()).isPresent()) throw new DuplicateResourceException("Storage key đã được đăng ký");
    if (assets.findByChecksumSha256(request.checksumSha256()).isPresent()) throw new DuplicateResourceException("Tệp có cùng checksum đã tồn tại");
    MediaAsset asset = assets.save(MediaAsset.builder().storageKey(request.storageKey()).checksumSha256(request.checksumSha256().toLowerCase()).contentType(request.contentType()).byteSize(request.byteSize()).originalFilename(request.originalFilename()).createdBy(userId).status(MediaAssetStatus.AVAILABLE).build());
    return mapper.toResponse(asset);
  }
  public MediaAssetResponse get(String id) { return mapper.toResponse(assets.findById(id).orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy media asset"))); }
}
