package com.example.MeTube.controller;

import com.example.MeTube.model.User;
import com.example.MeTube.service.UserService;
import org.springframework.web.bind.annotation.*;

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
    @GetMapping("/isFollowing")
    public boolean isFollowing(@RequestBody String userName, String followerName) {
        System.out.println("Received post request /isFollowing with body: " + userName + " followed by " + followerName);
        return userService.isFollowing(userName, followerName);
    }

    @CrossOrigin(origins = "*")
    @PostMapping("/toggleFollowing")
    public void toggleFollowing(@RequestBody String userName, String followerName) {
        System.out.println("Received post request /toggleFollowing with body: " + userName + " followed by " + followerName);
        userService.toggleFollowing(userName, followerName);
    }
}
