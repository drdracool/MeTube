package com.example.MeTube.controller;

import com.example.MeTube.model.Video;
import com.example.MeTube.service.VideoService;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.InputStream;
import java.sql.Blob;
import java.sql.SQLException;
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

    @CrossOrigin(origins = "*")
    @GetMapping("/getOneVideo/{id}")
    @ResponseBody
    public ResponseEntity<Resource> getOneVideo(@RequestHeader(value = "range", required = false) String rangeHeader,  @PathVariable Long id) throws SQLException {
        System.out.println("Received get request /getAllVideos");
        InputStream binaryStream = videoService.getOneVideo(id).getBinaryStream();
        InputStreamResource resource = new InputStreamResource(binaryStream);
        System.out.println(rangeHeader);
        return ResponseEntity.ok().contentType(MediaType.parseMediaType("video/mp4")).body(resource);
    }
}
