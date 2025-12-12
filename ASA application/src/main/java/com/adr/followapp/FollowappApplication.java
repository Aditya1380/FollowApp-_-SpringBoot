package com.adr.followapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.kafka.annotation.EnableKafka;

@SpringBootApplication
@EnableKafka
public class FollowappApplication {

	public static void main(String[] args) {
		SpringApplication.run(FollowappApplication.class, args);
	}

}
