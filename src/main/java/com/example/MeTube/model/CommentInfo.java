package com.example.MeTube.model;

import java.sql.Timestamp;

public record CommentInfo (Long id, String username, Long videoId, String content, Timestamp commentTime) {
}