package com.example.MeTube.controller;

import com.example.MeTube.model.Video;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.repository.UserRepository;
import com.example.MeTube.service.VideoService;
import org.apache.coyote.Response;
import org.hibernate.Hibernate;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourceRegion;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;

import java.io.*;
import java.sql.Blob;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;

import static org.springframework.http.HttpHeaders.*;

@RestController
public class VideoController {
    private final VideoService videoService;
    private final UserRepository userRepository;

    public VideoController (VideoService videoService,
                            UserRepository userRepository) {
        this.videoService = videoService;
        this.userRepository = userRepository;
    }

    @CrossOrigin(origins = "*")
    @GetMapping("/getAllVideos")
    @ResponseBody
    public List<Video> getAllVideos() {
        System.out.println("Received get request /getAllVideos");
        return videoService.getAllVideos();
    }

    @Transactional(readOnly = true)
    @GetMapping(value = "/getOneVideo/{id}", produces = "video/mp4")
    public ResponseEntity<Resource> streamVideo(@RequestHeader(value = "Range", required = false) String rangeHeader,
                                              @PathVariable Long id) throws Exception {

        Blob blob = videoService.getOneVideo(id);
        if (blob == null) {
            return ResponseEntity.notFound().build();
        }

        byte[] videoBytes = blob.getBytes(1, (int) blob.length());

        Resource resource = new ByteArrayResource(videoBytes);

        return ResponseEntity.ok().body(resource);

    }

    @CrossOrigin(origins = "*")
    @GetMapping(value = "/getOneVideoThumbnail/{id}", produces = {"image/jpg", "image/jpeg", "image/png"})
    public ResponseEntity<Resource> getOneVideoThumbnail(@PathVariable Long id) throws SQLException {
        System.out.println("Received get request /getOneVideoThumbnail: " + id);
        Blob thumbnailBlob = videoService.getOneVideoThumbnail(id);
        int blobLength = (int) thumbnailBlob.length();
        ByteArrayResource resource = new ByteArrayResource(thumbnailBlob.getBytes(1, blobLength));
        thumbnailBlob.free();
        return ResponseEntity.ok().body(resource);
    }

    @CrossOrigin(origins = "*")
    @GetMapping("/getAllVideoInfo")
    public List<VideoInfo> getAllVideoInfo() {
        System.out.println("Received get request /getAllVideoInfo");
        return videoService.getAllVideoInfo();
    }

    @CrossOrigin(origins = "*")
    @GetMapping("/search")
    public List<VideoInfo> search(@RequestParam(name="search") String keywords) {
        System.out.println("Received get request /search " + keywords);
        return videoService.findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(keywords);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/upload")
    public ResponseEntity<?> videoUpload(@RequestParam("video")MultipartFile video,
                                         @RequestParam("thumbnail")MultipartFile thumbnail,
                                         @RequestParam("title") String title,
                                         @RequestParam("creatorName") String creatorName) {
        System.out.println("Received get request /upload: " + title);

        Long videoId = videoService.upload(video, thumbnail, title, creatorName);
        return new ResponseEntity<>(videoId, HttpStatus.CREATED);
    }
}
