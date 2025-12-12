package com.adr.followapp.controller_ui;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/asa")
public class PageController {

	@GetMapping("/authentication")
	public String register() {
		return "auth";
	}

	@GetMapping("/home")
	public String home() {
		return "userhome";
	}
	
	@GetMapping("/user-post")
	public String userpost() {
		return "user-posts";
	}
}
