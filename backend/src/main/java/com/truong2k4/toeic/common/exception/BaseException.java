package com.truong2k4.toeic.common.exception;
import lombok.Getter; import org.springframework.http.HttpStatus;
@Getter public class BaseException extends RuntimeException { private final String code; private final HttpStatus status; public BaseException(String code, HttpStatus status, String message) { super(message); this.code=code; this.status=status; } }
