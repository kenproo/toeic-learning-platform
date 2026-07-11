package com.truong2k4.toeic.common.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import lombok.*;
@Getter @Builder @NoArgsConstructor @AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> { private boolean success; private int status; private String code; private String message; private T data; private Object errors; private String path; private Instant timestamp; private String requestId; }
