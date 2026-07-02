package com.example.MeTube.repository;

import com.example.MeTube.entity.CommentEntity;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface CommentRepository extends CrudRepository<CommentEntity, Long> {

    List<CommentEntity> findByVideoIdOrderByCommentTimeDesc(Long videoId);
    void deleteById(Long id);

    long countByVideoId(Long videoId);

    List<CommentEntity> findByVideoId(Long videoId);

    long deleteByVideoId(Long videoId);
}
