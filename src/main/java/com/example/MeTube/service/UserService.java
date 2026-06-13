package com.example.MeTube.service;

import com.example.MeTube.entity.UserEntity;
import com.example.MeTube.model.User;
import com.example.MeTube.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.time.Instant;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    };

    public boolean createNewUser(User userInput) {
        if (userRepository.existsByUsername(userInput.username())) {
            return false;
        }
        UserEntity user = new UserEntity();
        user.setUsername(userInput.username());
        user.setPassword(userInput.password());
        user.setLastLoginTime(Timestamp.from(Instant.now()));
        user.setActivated(true);
        userRepository.save(user);
        return true;
    }
}
