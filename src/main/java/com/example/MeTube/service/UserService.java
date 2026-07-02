package com.example.MeTube.service;

import com.example.MeTube.entity.FollowerEntity;
import com.example.MeTube.entity.UserEntity;
import com.example.MeTube.model.User;
import com.example.MeTube.repository.FollowerRepository;
import com.example.MeTube.repository.UserRepository;
import org.springframework.http.ProblemDetail;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestHeader;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final FollowerRepository followerRepository;

    public UserService(UserRepository userRepository, FollowerRepository followerRepository) {
        this.userRepository = userRepository;
        this.followerRepository = followerRepository;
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

    public void logOut(String username) {
        UserEntity user = userRepository.findByUsername(username);
        user.setToken("");
        userRepository.save(user);
    }

    public boolean existsByUsernameAndToken(String username, String token) {
        return userRepository.existsByUsernameAndToken(username, token);
    }

    public boolean isFollowing(String userName, String followerName) {
        Long userId = userRepository.findByUsername(userName).getId();
        Long followerId = userRepository.findByUsername(followerName).getId();
        return followerRepository.existsByUserIdAndFollowerId(userId, followerId);
    }

    public Integer toggleFollowing(String userName, String followerName) {
        Long userId = userRepository.findByUsername(userName).getId();
        Long followerId = userRepository.findByUsername(followerName).getId();
        if (followerRepository.existsByUserIdAndFollowerId(userId, followerId)) {
            followerRepository.deleteByUserIdAndFollowerId(userId, followerId);
            return 0;
        } else {
            FollowerEntity follower = new FollowerEntity();
            follower.setUserId(userId);
            follower.setFollowerId(followerId);
            followerRepository.save(follower);
            return 1;
        }
    }

    public long getSubsCount(String userName) {
        Long userId = userRepository.findByUsername(userName).getId();
        return followerRepository.countByUserId(userId);
    }
}
