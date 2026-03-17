package com.fsad.skill13.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins="*")
public class MessageController {

	@GetMapping("/")
	public String test(){
	    return "API Working";
	}
    @GetMapping("/api/message")
    public String getMessage() {
        return "Hello from Spring Boot Backend!";
    }

}