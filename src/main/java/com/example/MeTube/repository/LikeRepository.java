package com.example.MeTube.repository;

import com.example.MeTube.entity.LikeEntity;
import org.springframework.data.repository.CrudRepository;

public interface LikeRepository extends CrudRepository<LikeEntity, Long> {

    boolean existsByUserIdAndVideoId(Long userId, Long videoId);
    long countByVideoId(Long videoId);
    void deleteByUserIdAndVideoId(Long userId, Long videoId);

    void deleteByVideoId(Long videoId);
}
