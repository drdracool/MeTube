package com.example.MeTube.controller;

import com.example.MeTube.model.Video;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.service.VideoService;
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
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import static org.springframework.http.HttpHeaders.*;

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

    /*
    @Transactional(readOnly = true)
    @CrossOrigin(origins = "*")
    @GetMapping(value = "/getOneVideo/{id}", produces = "video/mp4")
    @ResponseBody
    public ResponseEntity<byte[]> streamVideo(@RequestHeader(value = "Range", required = false) String rangeHeader,
                                              @PathVariable Long id) throws Exception {
        Blob blob = videoService.getOneVideo(id);
        if (blob == null) {
            return ResponseEntity.notFound().build();
        }

        long totalLength = blob.length();

        // 1. Handle standard full video load (No Range Header)
        if (rangeHeader == null || !rangeHeader.startsWith("bytes=")) {
            byte[] allBytes = blob.getBytes(1, (int) totalLength);
            return ResponseEntity.ok()
                    .header(HttpHeaders.ACCEPT_RANGES, "bytes")
                    .contentLength(totalLength)
                    .body(allBytes);
        }

        // 2. Parse range requests safely
        String[] parts = rangeHeader.replace("bytes=", "").split("-");
        long start = Long.parseLong(parts[0]);
        long end;

        // Define a maximum chunk size (1MB) to keep memory usage low
        long maxChunkSize = 1024 * 1024;

        if (parts.length > 1 && !parts[1].isEmpty()) {
            end = Long.parseLong(parts[1]);
        } else {
            end = start + maxChunkSize;
        }

        int chunkSize = (int) (end - start + 1);

        // 3. Extract the exact byte array from the DB (JDBC Blobs are 1-indexed)
        byte[] videoChunk = blob.getBytes(start + 1, chunkSize);

        // 4. Return partial content with explicit, accurate headers matching the chunk
        return ResponseEntity.status(HttpStatus.PARTIAL_CONTENT)
                .header(HttpHeaders.ACCEPT_RANGES, "bytes")
                .header(HttpHeaders.CONTENT_RANGE, "bytes " + start + "-" + end + "/" + totalLength)
                .contentLength(chunkSize)
                .body(videoChunk);
    }

     */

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
    @GetMapping("/getAllThumbnails")
    public HashMap<Long, Blob> getAllThumbnails() {
        System.out.println("Received get request /getAllThumbnails ");
        return videoService.getAllThumbnails();
    }
}
