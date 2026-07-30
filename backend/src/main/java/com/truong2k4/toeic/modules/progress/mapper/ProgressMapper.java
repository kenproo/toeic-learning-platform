package com.truong2k4.toeic.modules.progress.mapper;

import com.truong2k4.toeic.modules.progress.dto.UserProgressResponse;
import com.truong2k4.toeic.modules.progress.entity.UserProgress;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring", uses = SkillProgressMapper.class)
public interface ProgressMapper { UserProgressResponse toResponse(UserProgress progress); }
