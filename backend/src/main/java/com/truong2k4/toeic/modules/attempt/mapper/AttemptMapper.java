package com.truong2k4.toeic.modules.attempt.mapper;

import com.truong2k4.toeic.modules.attempt.dto.AttemptResponse;
import com.truong2k4.toeic.modules.attempt.entity.ExamAttempt;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AttemptMapper { AttemptResponse toResponse(ExamAttempt attempt); }
