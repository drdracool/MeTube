package com.example.MeTube.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.sql.Blob;
import java.sql.Timestamp;

@Entity
public class VideoEntity {
    @Id
    @GeneratedValue
    private Long id;

    private String title;

    private Long creatorId;

    private Integer views;

    private Timestamp uploadedTime;

    private Blob thumbnail;

    private Blob videoContent;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Long getCreatorId() {
        return creatorId;
    }

    public void setCreatorId(Long creatorId) {
        this.creatorId = creatorId;
    }

    public Timestamp getUploadedTime() {
        return uploadedTime;
    }

    public void setUploadedTime(Timestamp uploadedTime) {
        this.uploadedTime = uploadedTime;
    }


    public Blob getVideoContent() {
        return videoContent;
    }

    public void setVideoContent(Blob videoContent) {
        this.videoContent = videoContent;
    }

    public Integer getViews() {
        return views;
    }

    public void setViews(Integer views) {
        this.views = views;
    }

    public Blob getThumbnail() {
        return thumbnail;
    }

    public void setThumbnail(Blob thumbnail) {
        this.thumbnail = thumbnail;
    }
}
