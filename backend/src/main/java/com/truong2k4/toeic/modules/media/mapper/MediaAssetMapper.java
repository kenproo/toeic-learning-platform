package com.truong2k4.toeic.modules.media.mapper;

import com.truong2k4.toeic.modules.media.dto.MediaAssetResponse;
import com.truong2k4.toeic.modules.media.entity.MediaAsset;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface MediaAssetMapper { MediaAssetResponse toResponse(MediaAsset asset); }
