package com.truong2k4.toeic.common.config;
import jakarta.servlet.*; import jakarta.servlet.http.*; import java.io.IOException; import java.util.UUID; import org.slf4j.MDC; import org.springframework.core.Ordered; import org.springframework.core.annotation.Order; import org.springframework.stereotype.Component; import org.springframework.web.filter.OncePerRequestFilter;
@Component @Order(Ordered.HIGHEST_PRECEDENCE)
public class RequestIdFilter extends OncePerRequestFilter {
 public static final String HEADER="X-Request-Id", ATTRIBUTE="requestId";
 @Override protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain) throws ServletException, IOException { String id=request.getHeader(HEADER); if(id==null||id.isBlank()) id=UUID.randomUUID().toString(); request.setAttribute(ATTRIBUTE,id); response.setHeader(HEADER,id); MDC.put(ATTRIBUTE,id); try { chain.doFilter(request,response); } finally { MDC.remove(ATTRIBUTE); } }
}
