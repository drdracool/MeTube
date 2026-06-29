package com.example.MeTube.controller;

import com.example.MeTube.model.User;
import com.example.MeTube.service.UserService;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.JsonNode;

@RestController
public class UserController {
    private final UserService userService;

    public UserController (UserService userService) {
        this.userService = userService;
    };

    @CrossOrigin(origins = "*")
    @PostMapping("/createUser")
    @ResponseBody
    public boolean createUser(@RequestBody User user) {
        System.out.println("Received post request /createUser with body: " + user);
        return userService.createNewUser(user);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/login")
    @ResponseBody
    public Object login(@RequestBody User user) {
        System.out.println("Received post request /login with body: " + user);
        return userService.login(user);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/isFollowing")
    public boolean isFollowing(@RequestBody JsonNode json) {
        System.out.println("Received post request /isFollowing with body: " + json.get("userName") + " followed by " + json.get("followerName"));
        return userService.isFollowing(json.get("userName").asString(), json.get("followerName").asString());
    }

    @CrossOrigin(origins = "*")
    @Transactional
    @PostMapping("/toggleFollowing")
    public Integer toggleFollowing(@RequestBody JsonNode json) {
        System.out.println("Received post request /toggleFollowing with body: " + json.get("userName") + " followed by " + json.get("followerName"));
        return userService.toggleFollowing(json.get("userName").asString(), json.get("followerName").asString());
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/getSubsCount")
    public long getSubsCount(@RequestBody String creatorName) {
        System.out.println("Received post request /getSubsCount with body: " + creatorName);
        return userService.getSubsCount(creatorName);
    }
}
