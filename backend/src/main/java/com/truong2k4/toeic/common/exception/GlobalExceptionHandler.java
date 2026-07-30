package com.truong2k4.toeic.common.exception;

import com.truong2k4.toeic.common.api.ApiResponse;
import com.truong2k4.toeic.common.api.ApiResponseFactory;
import com.truong2k4.toeic.common.api.ResponseCode;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import java.util.LinkedHashMap;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@Slf4j
@RestControllerAdvice
@RequiredArgsConstructor
public class GlobalExceptionHandler {
  private final ApiResponseFactory responses;

  @ExceptionHandler(BaseException.class)
  ResponseEntity<ApiResponse<Void>> handleBaseException(
    BaseException exception,
    HttpServletRequest request
  ) {
    log.warn("{}: {}", exception.getCode(), exception.getMessage());
    return error(
      exception.getStatus(),
      exception.getCode(),
      exception.getMessage(),
      null,
      request
    );
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<ApiResponse<Void>> handleInvalidArgument(
    MethodArgumentNotValidException exception,
    HttpServletRequest request
  ) {
    Map<String, String> errors = new LinkedHashMap<>();
    for (FieldError fieldError : exception.getBindingResult().getFieldErrors()) {
      errors.putIfAbsent(fieldError.getField(), fieldError.getDefaultMessage());
    }
    return validationError(errors, request);
  }

  @ExceptionHandler(ConstraintViolationException.class)
  ResponseEntity<ApiResponse<Void>> handleConstraintViolation(
    ConstraintViolationException exception,
    HttpServletRequest request
  ) {
    Map<String, String> errors = new LinkedHashMap<>();
    exception.getConstraintViolations().forEach(violation ->
      errors.put(violation.getPropertyPath().toString(), violation.getMessage())
    );
    return validationError(errors, request);
  }

  @ExceptionHandler({
    HttpMessageNotReadableException.class,
    MissingServletRequestParameterException.class,
    MethodArgumentTypeMismatchException.class
  })
  ResponseEntity<ApiResponse<Void>> handleBadRequest(Exception exception, HttpServletRequest request) {
    return error(
      HttpStatus.BAD_REQUEST,
      ResponseCode.BAD_REQUEST.getCode(),
      "Yêu cầu không hợp lệ",
      null,
      request
    );
  }

  @ExceptionHandler({BadCredentialsException.class, AuthenticationException.class})
  ResponseEntity<ApiResponse<Void>> handleAuthentication(
    Exception exception,
    HttpServletRequest request
  ) {
    return error(
      HttpStatus.UNAUTHORIZED,
      ResponseCode.UNAUTHORIZED.getCode(),
      "Thông tin xác thực không hợp lệ",
      null,
      request
    );
  }

  @ExceptionHandler(AccessDeniedException.class)
  ResponseEntity<ApiResponse<Void>> handleAccessDenied(
    AccessDeniedException exception,
    HttpServletRequest request
  ) {
    return error(
      HttpStatus.FORBIDDEN,
      ResponseCode.FORBIDDEN.getCode(),
      ResponseCode.FORBIDDEN.getDefaultMessage(),
      null,
      request
    );
  }

  @ExceptionHandler({NoResourceFoundException.class})
  ResponseEntity<ApiResponse<Void>> handleNotFound(Exception exception, HttpServletRequest request) {
    return error(
      HttpStatus.NOT_FOUND,
      ResponseCode.RESOURCE_NOT_FOUND.getCode(),
      ResponseCode.RESOURCE_NOT_FOUND.getDefaultMessage(),
      null,
      request
    );
  }

  @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
  ResponseEntity<ApiResponse<Void>> handleMethodNotAllowed(
    HttpRequestMethodNotSupportedException exception,
    HttpServletRequest request
  ) {
    return error(
      HttpStatus.METHOD_NOT_ALLOWED,
      "METHOD_NOT_ALLOWED",
      "Phương thức HTTP không được hỗ trợ",
      null,
      request
    );
  }

  @ExceptionHandler(DuplicateKeyException.class)
  ResponseEntity<ApiResponse<Void>> handleDuplicateKey(
    DuplicateKeyException exception,
    HttpServletRequest request
  ) {
    log.warn("Database unique constraint rejected the request");
    return error(
      HttpStatus.CONFLICT,
      ResponseCode.DUPLICATE_RESOURCE.getCode(),
      ResponseCode.DUPLICATE_RESOURCE.getDefaultMessage(),
      null,
      request
    );
  }

  @ExceptionHandler(Exception.class)
  ResponseEntity<ApiResponse<Void>> handleUnexpected(
    Exception exception,
    HttpServletRequest request
  ) {
    log.error("Unhandled server error", exception);
    return error(
      HttpStatus.INTERNAL_SERVER_ERROR,
      ResponseCode.INTERNAL_SERVER_ERROR.getCode(),
      ResponseCode.INTERNAL_SERVER_ERROR.getDefaultMessage(),
      null,
      request
    );
  }

  private ResponseEntity<ApiResponse<Void>> validationError(
    Map<String, String> errors,
    HttpServletRequest request
  ) {
    return error(
      HttpStatus.BAD_REQUEST,
      ResponseCode.VALIDATION_ERROR.getCode(),
      ResponseCode.VALIDATION_ERROR.getDefaultMessage(),
      errors,
      request
    );
  }

  private ResponseEntity<ApiResponse<Void>> error(
    HttpStatus status,
    String code,
    String message,
    Object errors,
    HttpServletRequest request
  ) {
    return ResponseEntity.status(status)
      .body(responses.error(status, code, message, errors, request));
  }
}
