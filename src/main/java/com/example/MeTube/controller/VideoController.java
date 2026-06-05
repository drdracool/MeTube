package com.example.MeTube.controller;

import com.example.MeTube.model.Video;
import com.example.MeTube.service.VideoService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class VideoController {
    private final VideoService videoService;

    public VideoController (VideoService videoService) {
        this.videoService = videoService;
    }

    @CrossOrigin(origins = "*")
    @GetMapping("/getAllVideos")
    @ResponseBody
    public List<Video> getAllVideos() {
        System.out.println("Received get request /getAllVideos");
        return videoService.getAllVideos();
    }
}
