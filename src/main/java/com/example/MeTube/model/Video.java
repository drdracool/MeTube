package com.example.MeTube.model;

import java.sql.Blob;
import java.sql.Timestamp;

public record Video (Long id, String title, Long creatorId, Integer views, Timestamp uploadedTime, Blob videoContent) {
}
