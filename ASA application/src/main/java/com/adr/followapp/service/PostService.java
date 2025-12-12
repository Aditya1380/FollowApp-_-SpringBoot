package com.adr.followapp.service;

import java.util.List;

import org.springframework.data.domain.Page;

import com.adr.followapp.dto.PostContent;
import com.adr.followapp.dto.PostDto;

public interface PostService {

	PostDto createPost(PostContent postContent);
	
	String deletePost(Long id);
	
	List<PostDto> listAllPost(Long userId);
	
	List<PostDto> listAllPostEveryUser();
	
	Page<PostDto> getAllPosts(int page, int size);
}
