package com.example.MeTube.controller;

import com.example.MeTube.model.CommentInfo;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.repository.UserRepository;
import com.example.MeTube.service.UserService;
import com.example.MeTube.service.VideoService;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.JsonNode;

import java.io.*;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.*;

@RestController
public class VideoController {
    private final VideoService videoService;
    private final UserService userService;

    public VideoController (VideoService videoService, UserService userService) {
        this.videoService = videoService;
        this.userService = userService;
    }

    @Transactional
    @GetMapping(value = "/getOneVideo/{id}", produces = "video/mp4")
    public ResponseEntity<Resource> streamVideo(@RequestHeader(value = "Range", required = false) String rangeHeader,
                                              @PathVariable Long id) throws Exception {
        System.out.println("Received get request /getOneVideo: " + id);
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
    @PostMapping("/getOneVideoInfo")
    public VideoInfo getOneVideoInfo(@RequestBody Long id) {
        System.out.println("Received get request /getOneVideoInfo" + id);
        return videoService.getOneVideoInfo(id);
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

    @CrossOrigin(origins = "*")
    @PostMapping("/updateVideo")
    public ResponseEntity<?> updateVideo(@RequestParam("id")Long id,
                                         @RequestParam(value="thumbnail") Optional<MultipartFile> thumbnail,
                                         @RequestParam(value="title") Optional<String> title) throws IOException {
        System.out.println("Received get request /updateVideo: " + title);

        videoService.updateVideo(id, thumbnail, title);
        return new ResponseEntity<>(HttpStatus.ACCEPTED);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getUserVideos")
    public Object getUserVideos(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody String creatorName) {
        System.out.println("Received get request /getUserVideos " + creatorName);

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.findByCreatorIdOrderByUploadedTimeDesc(creatorName);
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getCreatorVideoCount")
    public Object getCreatorVideoCount(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody String creatorName) {
        System.out.println("Received post request /getCreatorVideoCount with body: " + creatorName);

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.getCreatorVideoCount(creatorName);
        } else {
            return ProblemDetail.forStatus(401);
        }

    }

    @CrossOrigin(origins = "*")
    @Transactional
    @PostMapping("/toggleLike")
    public Object toggleLike(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody JsonNode json) {
        System.out.println("Received post request /toggleLike with body: " + json.get("id") + " " + json.get("username"));

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.toggleLike(json.get("id").asLong(), json.get("username").asString());
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/alreadyLiked")
    public Object alreadyLiked(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody JsonNode json) {
        System.out.println("Received post request /alreadyLiked with body: " + json.get("id") + " " + json.get("username"));

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.alreadyLiked(json.get("id").asLong(), json.get("username").asString());
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getLikes")
    public long getLikes(@RequestBody long id) {
        System.out.println("Received post request /getLikes with body: " + id);
        return videoService.getLikes(id);
    }

    @CrossOrigin(origins = "*")
    @Transactional
    @PostMapping("/removeVideo")
    public Object removeVideo(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody long videoId) {
        System.out.println("Received get request /removeVideo: " + videoId);

        if (userService.existsByUsernameAndToken(username, token)) {
            videoService.removeVideo(videoId);
            return ResponseEntity.ok();
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @Transactional
    @PostMapping("/toggleCommentLike")
    public Object toggleCommentLike(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody JsonNode json) {
        System.out.println("Received post request /toggleCommentLike with body: " + json.get("id") + " " + json.get("username"));

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.toggleCommentLike(json.get("id").asLong(), json.get("username").asString());
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/alreadyLikedComment")
    public Object alreadyLikedComment(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody JsonNode json) {
        System.out.println("Received post request /alreadyLikedComment with body: " + json.get("id") + " " + json.get("username"));

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.alreadyLikedComment(json.get("id").asLong(), json.get("username").asString());
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getCommentLikes")
    public long getCommentLikes(@RequestBody long id) {
        System.out.println("Received post request /getCommentLikes with body: " + id);
        return videoService.getCommentLikes(id);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getVideoComments")
    public List<CommentInfo> getVideoComments(@RequestBody long videoId) {
        System.out.println("Received get request /getVideoComments");
        return videoService.getVideoComments(videoId);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/addComment")
    public Object addComment(@RequestParam("token") String token, @RequestParam("username") String username, @RequestParam("videoId") long videoId, @RequestParam("content") String content) {
        System.out.println("Received get request /addComment for video: " + videoId + " username: " + username + " content: " + content);

        if (userService.existsByUsernameAndToken(username, token)) {
            return videoService.addComment(videoId, username, content);
        } else {
            return ProblemDetail.forStatus(401);
        }
    }

    @CrossOrigin(origins = "*")
    @Transactional
    @PostMapping("/removeComment")
    public Object removeComment(@RequestHeader("token") String token, @RequestHeader("username") String username, @RequestBody long commentId) {
        System.out.println("Received get request /removeComment");

        if (userService.existsByUsernameAndToken(username, token)) {
            videoService.removeComment(commentId);
            return ResponseEntity.ok();
        } else {
            return ProblemDetail.forStatus(401);
        }

    }

    @CrossOrigin(origins = "*")
    @PostMapping("/countVideoComments")
    public long countVideoComments(@RequestBody long videoId) {
        System.out.println("Received get request /countVideoComments");
        return videoService.countVideoComments(videoId);
    }
}
