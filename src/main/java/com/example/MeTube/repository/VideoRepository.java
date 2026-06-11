package com.example.MeTube.repository;

import com.example.MeTube.entity.VideoEntity;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface VideoRepository extends CrudRepository<VideoEntity, Long> {
    @NonNull
    public List<VideoEntity> findAll();

    public VideoEntity findVideoById(long id);

    List<VideoEntity> findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(String keyword);
}
