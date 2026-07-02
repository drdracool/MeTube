package com.example.MeTube.repository;

import com.example.MeTube.entity.UserEntity;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<UserEntity, Long> {
    public UserEntity findUserById(long id);
    UserEntity findByUsernameAndPassword(String username, String password);
    boolean existsByUsername(String username);
    UserEntity findByUsername(String username);
    boolean existsByUsernameAndToken(String username, String token);

}
