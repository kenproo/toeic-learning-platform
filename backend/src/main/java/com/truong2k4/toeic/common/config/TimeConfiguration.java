package com.truong2k4.toeic.common.config;

import java.time.Clock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class TimeConfiguration {
  @Bean Clock clock() { return Clock.systemUTC(); }
}
