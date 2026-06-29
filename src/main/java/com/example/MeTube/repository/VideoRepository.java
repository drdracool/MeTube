package com.example.MeTube.repository;

import com.example.MeTube.entity.VideoEntity;
import com.example.MeTube.model.Video;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import java.sql.Blob;
import java.util.List;
import java.util.Set;

public interface VideoRepository extends CrudRepository<VideoEntity, Long> {
    @NonNull
    public List<VideoEntity> findAll();

    public VideoEntity findVideoById(long id);

    Set<VideoEntity> findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(String keyword);

    List<VideoEntity> findByCreatorIdOrderByUploadedTimeDesc(Long creatorId);

    long countByCreatorId(Long creatorId);
}
