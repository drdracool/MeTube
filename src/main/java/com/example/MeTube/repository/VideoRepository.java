package com.example.MeTube.repository;

import com.example.MeTube.entity.VideoEntity;
import org.jspecify.annotations.NonNull;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Set;

public interface VideoRepository extends CrudRepository<VideoEntity, Long> {
    @NonNull
    public List<VideoEntity> findAll();

    public VideoEntity findVideoById(long id);

    Set<VideoEntity> findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(String keyword);

    List<VideoEntity> findByCreatorIdOrderByUploadedTimeDesc(Long creatorId);

    long countByCreatorId(Long creatorId);

    void deleteById(Long Id);
}
