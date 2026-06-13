package com.example.MeTube.service;

import com.example.MeTube.entity.VideoEntity;
import com.example.MeTube.model.Video;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.repository.UserRepository;
import com.example.MeTube.repository.VideoRepository;
import org.springframework.stereotype.Service;

import java.sql.Blob;
import java.util.*;

@Service
public class VideoService {
    private final VideoRepository videoRepository;
    private final UserRepository userRepository;

    public VideoService(VideoRepository videoRepository, UserRepository userRepository){
        this.videoRepository = videoRepository;
        this.userRepository = userRepository;
    }

    public List<Video> getAllVideos() {
        List<VideoEntity> list = videoRepository.findAll();
        return mapVideoEntitiesToVideos(list);
    }

    public Blob getOneVideo(long id) {
        return videoRepository.findVideoById(id).getVideoContent();
    }

    public List<VideoInfo> getAllVideoInfo() {
        List<VideoEntity> list = videoRepository.findAll();
        List<VideoInfo> result = mapVideoEntitiesToVideoInfos(list);
        result.sort(Comparator.comparing(VideoInfo::uploadedTime).reversed());
        return result;
    }

    public HashMap<Long, Blob> getAllThumbnails() {
        List<VideoEntity> list = videoRepository.findAll();
        HashMap<Long, Blob> result = new HashMap<>();
        for (var video : list) {
            result.put(video.getId(), video.getThumbnail());
        }
        return result;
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

    public List<VideoInfo> mapVideoEntitiesToVideoInfos(List<VideoEntity> list) {
        List<VideoInfo> result = new ArrayList<>();
        list.forEach(videoEntity -> result.add(new VideoInfo(videoEntity.getId(), videoEntity.getTitle(), userRepository.findUserById(videoEntity.getCreatorId()).getUsername(), videoEntity.getViews(), videoEntity.getUploadedTime())));
        return result;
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
