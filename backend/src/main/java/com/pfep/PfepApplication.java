package com.pfep;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class PfepApplication {
    public static void main(String[] args) {
        SpringApplication.run(PfepApplication.class, args);
    }
}
