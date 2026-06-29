package com.example.MeTube.repository;

import com.example.MeTube.entity.FollowerEntity;
import org.springframework.data.repository.CrudRepository;

public interface FollowerRepository extends CrudRepository<FollowerEntity, Long> {


    long deleteByUserIdAndFollowerId(Long userId, Long followerId);

    boolean existsByUserIdAndFollowerId(Long userId, Long followerId);

    long countByUserId(Long userId);

};



