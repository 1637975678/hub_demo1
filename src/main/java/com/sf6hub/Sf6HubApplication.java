package com.sf6hub;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.sf6hub.mapper")
public class Sf6HubApplication {
    public static void main(String[] args) {
        SpringApplication.run(Sf6HubApplication.class, args);
    }
}
