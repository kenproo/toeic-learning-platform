package com.truong2k4.toeic.common.api;

import jakarta.servlet.http.HttpServletRequest;
import java.time.Instant;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
@Component
public class ApiResponseFactory {
  public <T> ApiResponse<T> success(HttpStatus status, ResponseCode code, T data, HttpServletRequest request) { return response(true, status, code.getCode(), code.getDefaultMessage(), data, null, request); }
  public ApiResponse<Void> success(HttpStatus status, ResponseCode code, HttpServletRequest request) { return success(status, code, null, request); }
  public ApiResponse<Void> error(HttpStatus status, String code, String message, Object errors, HttpServletRequest request) { return response(false, status, code, message, null, errors, request); }
  private <T> ApiResponse<T> response(boolean success, HttpStatus status, String code, String message, T data, Object errors, HttpServletRequest request) { return ApiResponse.<T>builder().success(success).status(status.value()).code(code).message(message).data(data).errors(errors).path(request == null ? null : request.getRequestURI()).timestamp(Instant.now()).requestId(request == null ? null : (String) request.getAttribute("requestId")).build(); }
}
