package com.truong2k4.toeic.modules.progress.mapper;

import com.truong2k4.toeic.modules.progress.dto.SkillProgressResponse;
import com.truong2k4.toeic.modules.progress.entity.SkillProgress;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface SkillProgressMapper { SkillProgressResponse toResponse(SkillProgress progress); }
