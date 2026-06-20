package com.example.MeTube.model;

import java.sql.Blob;
import java.sql.Timestamp;

public record VideoInfo (Long id, String title, String creatorName, Integer views, Timestamp uploadedTime) {
}