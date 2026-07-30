package com.truong2k4.toeic.modules.attempt.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record AnswerRequest(@NotBlank @Pattern(regexp = "[A-D]", message = "Đáp án phải là A, B, C hoặc D") String selectedOption) {}
