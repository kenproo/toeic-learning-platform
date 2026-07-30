package com.truong2k4.toeic.modules.result.mapper;

import com.truong2k4.toeic.modules.result.dto.ExamResultResponse;
import com.truong2k4.toeic.modules.result.entity.ExamResult;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ExamResultMapper { ExamResultResponse toResponse(ExamResult result); }
