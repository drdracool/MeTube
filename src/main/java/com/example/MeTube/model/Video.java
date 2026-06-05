package com.example.MeTube.model;

import java.sql.Blob;
import java.sql.Timestamp;

public record Video (Long id, String title, Long creatorId, Timestamp uploadedTime, Blob videoContent) {
}
