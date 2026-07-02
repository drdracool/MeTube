package com.example.MeTube.repository;

import com.example.MeTube.entity.CommentLikeEntity;
import org.springframework.data.repository.CrudRepository;

public interface CommentLikeRepository extends CrudRepository<CommentLikeEntity, Long> {
    boolean existsByUserIdAndCommentId(Long userId, Long commentId);
    long countByCommentId(Long commentId);
    long deleteByUserIdAndCommentId(Long userId, Long commentId);

    void deleteByCommentId(Long commentId);
}
