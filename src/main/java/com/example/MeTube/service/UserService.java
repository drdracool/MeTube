package com.example.MeTube.service;

import com.example.MeTube.entity.UserEntity;
import com.example.MeTube.model.User;
import com.example.MeTube.repository.UserRepository;
import org.springframework.http.ProblemDetail;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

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

    public Object login(User userInput) {
        UserEntity databaseUser = userRepository.findByUsernameAndPassword(userInput.username(), userInput.password());
        System.out.println("databaseUser for login: " + databaseUser);
        if (databaseUser == null) {
            return ProblemDetail.forStatus(404);
        } else if (!databaseUser.isActivated()) {
            return ProblemDetail.forStatus(403);
        } else {
            Timestamp lastLoginTime = Timestamp.from(Instant.now());
            databaseUser.setLastLoginTime(lastLoginTime);
            String toBeCoded = databaseUser.getUsername() + databaseUser.getPassword() + lastLoginTime;
            String token = Base64.getEncoder().encodeToString(toBeCoded.getBytes());
            databaseUser.setToken(token);
            userRepository.save(databaseUser);
            Map<String, String> result = new HashMap<>();
            result.put("username", userInput.username());
            result.put("token", token);
            return result;
        }
    }
}
