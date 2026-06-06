package com.example.MeTube.service;

import com.example.MeTube.entity.VideoEntity;
import com.example.MeTube.model.Video;
import com.example.MeTube.repository.VideoRepository;
import org.springframework.stereotype.Service;

import java.sql.Blob;
import java.util.ArrayList;
import java.util.List;

@Service
public class VideoService {
    private final VideoRepository videoRepository;

    public VideoService(VideoRepository videoRepository) {
        this.videoRepository = videoRepository;
    }

    public List<Video> getAllVideos() {
        List<VideoEntity> list = videoRepository.findAll();
        return mapVideoEntitiesToVideos(list);
    }

    public Blob getOneVideo(long id) {
        Video video =  mapVideoEntityToVideo(videoRepository.findVideoById(id));
        return video.videoContent();
    }

    private List<Video> mapVideoEntitiesToVideos(List<VideoEntity> videoEntities) {
        List<Video> result = new ArrayList<>();
        videoEntities.forEach(videoEntity -> result.add(mapVideoEntityToVideo(videoEntity)));
        return result;
    }

    private Video mapVideoEntityToVideo(VideoEntity videoEntity) {
        return new Video(videoEntity.getId(), videoEntity.getTitle(), videoEntity.getCreatorId(), videoEntity.getUploadedTime(), videoEntity.getVideoContent());
    }
}
