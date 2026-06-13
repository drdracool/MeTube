package com.example.MeTube.model;
import java.sql.Timestamp;

public record User (String username, String password, boolean isActivated, Timestamp lastLoginTime) {}
