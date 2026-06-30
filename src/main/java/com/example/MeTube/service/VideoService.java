package com.example.MeTube.service;

import com.example.MeTube.entity.FollowerEntity;
import com.example.MeTube.entity.LikeEntity;
import com.example.MeTube.entity.VideoEntity;
import com.example.MeTube.model.Video;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.repository.LikeRepository;
import com.example.MeTube.repository.UserRepository;
import com.example.MeTube.repository.VideoRepository;
import org.hibernate.Hibernate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Blob;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;

@Service
public class VideoService {
    private final VideoRepository videoRepository;
    private final UserRepository userRepository;
    private final LikeRepository likeRepository;

    public VideoService(VideoRepository videoRepository, UserRepository userRepository, LikeRepository likeRepository){
        this.videoRepository = videoRepository;
        this.userRepository = userRepository;
        this.likeRepository = likeRepository;
    }

    public List<Video> getAllVideos() {
        List<VideoEntity> list = videoRepository.findAll();
        return mapVideoEntitiesToVideos(list);
    }

    public Blob getOneVideo(long id) {
        VideoEntity video = videoRepository.findVideoById(id);
        Integer newViews = video.getViews() + 1;
        video.setViews(newViews);
        videoRepository.save(video);
        return video.getVideoContent();
    }

    public Blob getOneVideoThumbnail(long id) {return videoRepository.findVideoById(id).getThumbnail();}

    public List<VideoInfo> getAllVideoInfo() {
        List<VideoEntity> list = videoRepository.findAll();
        System.out.println(list.size());
        List<VideoInfo> result = mapVideoEntitiesToVideoInfos(list);
        System.out.println(result.size());
        result.sort(Comparator.comparing(VideoInfo::uploadedTime).reversed());
        return result;
    }

    public VideoInfo getOneVideoInfo(Long id) {
        VideoEntity video = videoRepository.findVideoById(id);
        return mapVideoEntityToVideoInfo(video);
    }

    public List<VideoInfo> findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(String keywords) {
        String[] keywordList = keywords.split(" ");
        Set<VideoEntity> result = videoRepository.findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(keywordList[0]);
        if (keywordList.length > 1) {
            for (var keyword : keywordList) {
                Set<VideoEntity> set = videoRepository.findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(keyword);
                result.retainAll(set);
            }
        }

        List<VideoEntity> list = result.stream().toList();
        return mapVideoEntitiesToVideoInfos(list);
    }

    public Long upload(MultipartFile video, MultipartFile thumbnail, String title, String creatorName) {
        try {
            byte[] videoBytes = video.getBytes();
            Blob videoBlob = Hibernate.getLobHelper().createBlob(videoBytes);
            Long creatorId = userRepository.findByUsername(creatorName).getId();
            Timestamp uploadedTime = Timestamp.from(Instant.now());
            byte[] thumbnailBytes = thumbnail.getBytes();
            Blob thumbnailBlob = Hibernate.getLobHelper().createBlob(thumbnailBytes);
            VideoEntity newVideo = new VideoEntity();
            newVideo.setTitle(title);
            newVideo.setCreatorId(creatorId);
            newVideo.setUploadedTime(uploadedTime);
            newVideo.setThumbnail(thumbnailBlob);
            newVideo.setVideoContent(videoBlob);
            newVideo.setViews(0);
            VideoEntity savedVideo = videoRepository.save(newVideo);
            return savedVideo.getId();
        } catch (IOException e) {
            System.out.println(Arrays.toString(e.getStackTrace()));
        }
        return 0L;
    }

    public List<VideoInfo> findByCreatorIdOrderByUploadedTimeDesc(String creatorName) {
        Long creatorId = userRepository.findByUsername(creatorName).getId();
        return mapVideoEntitiesToVideoInfos(videoRepository.findByCreatorIdOrderByUploadedTimeDesc(creatorId));
    }

    public void updateVideo(Long id, Optional<MultipartFile> thumbnail, Optional<String> title) throws IOException {
        VideoEntity video = videoRepository.findVideoById(id);
        if (thumbnail.isPresent()) {
            byte[] thumbnailBytes = thumbnail.get().getBytes();
            Blob thumbnailBlob = Hibernate.getLobHelper().createBlob(thumbnailBytes);
            video.setThumbnail(thumbnailBlob);
        }
        title.ifPresent(video::setTitle);
        videoRepository.save(video);
    }

    public long getCreatorVideoCount(String creatorName) {
        System.out.println("findByUsername for getCreatorVideoCount: " + creatorName);
        Long userId = userRepository.findByUsername(creatorName).getId();
        return videoRepository.countByCreatorId(userId);
    }

    public long toggleLike(Long videoId, String userName) {
        System.out.println("findByUsername for toggleLike: " + userName);
        Long userId = userRepository.findByUsername(userName).getId();
        if (likeRepository.existsByUserIdAndVideoId(userId, videoId)) {
            likeRepository.deleteByUserIdAndVideoId(userId, videoId);
        } else {
            LikeEntity like = new LikeEntity();
            like.setUserId(userId);
            like.setVideoId(videoId);
            likeRepository.save(like);
        }
        return likeRepository.countByVideoId(videoId);
    }

    public long getLikes(Long id) {
        return likeRepository.countByVideoId(id);
    }

    private List<VideoInfo> mapVideoEntitiesToVideoInfos(List<VideoEntity> list) {
        List<VideoInfo> result = new ArrayList<>();
        list.forEach(videoEntity -> result.add(mapVideoEntityToVideoInfo(videoEntity)));
        return result;
    }

    private VideoInfo mapVideoEntityToVideoInfo(VideoEntity videoEntity) {
        return new VideoInfo(videoEntity.getId(), videoEntity.getTitle(), userRepository.findUserById(videoEntity.getCreatorId()).getUsername(), videoEntity.getViews(), videoEntity.getUploadedTime());
    }

    private List<Video> mapVideoEntitiesToVideos(List<VideoEntity> videoEntities) {
        List<Video> result = new ArrayList<>();
        videoEntities.forEach(videoEntity -> result.add(mapVideoEntityToVideo(videoEntity)));
        return result;
    }

    private Video mapVideoEntityToVideo(VideoEntity videoEntity) {
        return new Video(videoEntity.getId(), videoEntity.getTitle(), videoEntity.getCreatorId(), videoEntity.getViews(), videoEntity.getUploadedTime(), videoEntity.getVideoContent());
    }


}
