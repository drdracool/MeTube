package com.example.MeTube.repository;

import com.example.MeTube.entity.UserEntity;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<UserEntity, Long> {
    public UserEntity findUserById(long id);
}
