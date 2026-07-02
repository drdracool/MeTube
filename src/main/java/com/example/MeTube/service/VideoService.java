package com.example.MeTube.service;

import com.example.MeTube.entity.CommentEntity;
import com.example.MeTube.entity.CommentLikeEntity;
import com.example.MeTube.entity.LikeEntity;
import com.example.MeTube.entity.VideoEntity;
import com.example.MeTube.model.CommentInfo;
import com.example.MeTube.model.VideoInfo;
import com.example.MeTube.repository.*;
import org.hibernate.Hibernate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Blob;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;

@Service
public class VideoService {
    private final VideoRepository videoRepository;
    private final UserRepository userRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;
    private final CommentLikeRepository commentLikeRepository;

    public VideoService(VideoRepository videoRepository, UserRepository userRepository, LikeRepository likeRepository, CommentRepository commentRepository, CommentLikeRepository commentLikeRepository){
        this.videoRepository = videoRepository;
        this.userRepository = userRepository;
        this.likeRepository = likeRepository;
        this.commentRepository = commentRepository;
        this.commentLikeRepository = commentLikeRepository;
    }

    public Blob getOneVideo(long id) {
        VideoEntity video = videoRepository.findVideoById(id);
        Integer newViews = video.getViews() + 1;
        video.setViews(newViews);
        videoRepository.save(video);
        return video.getVideoContent();
    }

    public Blob getOneVideoThumbnail(long id) {return videoRepository.findVideoById(id).getThumbnail();}

    public List<VideoInfo> getAllVideoInfo() {
        List<VideoEntity> list = videoRepository.findAll();
        System.out.println(list.size());
        List<VideoInfo> result = mapVideoEntitiesToVideoInfos(list);
        System.out.println(result.size());
        result.sort(Comparator.comparing(VideoInfo::uploadedTime).reversed());
        return result;
    }

    public VideoInfo getOneVideoInfo(Long id) {
        VideoEntity video = videoRepository.findVideoById(id);
        return mapVideoEntityToVideoInfo(video);
    }

    public List<VideoInfo> findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(String keywords) {
        String[] keywordList = keywords.split(" ");
        Set<VideoEntity> result = videoRepository.findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(keywordList[0]);
        if (keywordList.length > 1) {
            for (var keyword : keywordList) {
                Set<VideoEntity> set = videoRepository.findByTitleContainsIgnoreCaseOrderByUploadedTimeDesc(keyword);
                result.retainAll(set);
            }
        }

        List<VideoEntity> list = result.stream().toList();
        return mapVideoEntitiesToVideoInfos(list);
    }

    public Long upload(MultipartFile video, MultipartFile thumbnail, String title, String creatorName) {
        try {
            byte[] videoBytes = video.getBytes();
            Blob videoBlob = Hibernate.getLobHelper().createBlob(videoBytes);
            Long creatorId = userRepository.findByUsername(creatorName).getId();
            Timestamp uploadedTime = Timestamp.from(Instant.now());
            byte[] thumbnailBytes = thumbnail.getBytes();
            Blob thumbnailBlob = Hibernate.getLobHelper().createBlob(thumbnailBytes);
            VideoEntity newVideo = new VideoEntity();
            newVideo.setTitle(title);
            newVideo.setCreatorId(creatorId);
            newVideo.setUploadedTime(uploadedTime);
            newVideo.setThumbnail(thumbnailBlob);
            newVideo.setVideoContent(videoBlob);
            newVideo.setViews(0);
            VideoEntity savedVideo = videoRepository.save(newVideo);
            return savedVideo.getId();
        } catch (IOException e) {
            System.out.println(Arrays.toString(e.getStackTrace()));
        }
        return 0L;
    }

    public List<VideoInfo> findByCreatorIdOrderByUploadedTimeDesc(String creatorName) {
        Long creatorId = userRepository.findByUsername(creatorName).getId();
        return mapVideoEntitiesToVideoInfos(videoRepository.findByCreatorIdOrderByUploadedTimeDesc(creatorId));
    }

    public void updateVideo(Long id, Optional<MultipartFile> thumbnail, Optional<String> title) throws IOException {
        VideoEntity video = videoRepository.findVideoById(id);
        if (thumbnail.isPresent()) {
            byte[] thumbnailBytes = thumbnail.get().getBytes();
            Blob thumbnailBlob = Hibernate.getLobHelper().createBlob(thumbnailBytes);
            video.setThumbnail(thumbnailBlob);
        }
        title.ifPresent(video::setTitle);
        videoRepository.save(video);
    }

    public long getCreatorVideoCount(String creatorName) {
        System.out.println("findByUsername for getCreatorVideoCount: " + creatorName);
        Long userId = userRepository.findByUsername(creatorName).getId();
        return videoRepository.countByCreatorId(userId);
    }

    public long toggleLike(Long videoId, String userName) {
        System.out.println("findByUsername for toggleLike: " + userName);
        boolean alreadyLiked = alreadyLiked(videoId, userName);
        Long userId = userRepository.findByUsername(userName).getId();
        if (alreadyLiked) {
            likeRepository.deleteByUserIdAndVideoId(userId, videoId);
        } else {
            LikeEntity like = new LikeEntity();
            like.setUserId(userId);
            like.setVideoId(videoId);
            likeRepository.save(like);
        }
        return likeRepository.countByVideoId(videoId);
    }

    public boolean alreadyLiked(Long videoId, String userName) {
        Long userId = userRepository.findByUsername(userName).getId();
        return likeRepository.existsByUserIdAndVideoId(userId, videoId);
    }

    public long getLikes(Long id) {
        return likeRepository.countByVideoId(id);
    }

    public void removeVideo(Long videoId) {
        videoRepository.deleteById(videoId);
        likeRepository.deleteByVideoId(videoId);
        List<CommentEntity> comments = commentRepository.findByVideoId(videoId);
        for (var comment : comments) {
            commentLikeRepository.deleteByCommentId(comment.getId());
        }
        commentRepository.deleteByVideoId(videoId);
    }

    public long toggleCommentLike(Long commentId, String userName) {
        boolean alreadyLiked = alreadyLikedComment(commentId, userName);
        Long userId = userRepository.findByUsername(userName).getId();
        if (alreadyLiked) {
            commentLikeRepository.deleteByUserIdAndCommentId(userId, commentId);
        } else {
            CommentLikeEntity like = new CommentLikeEntity();
            like.setUserId(userId);
            like.setCommentId(commentId);
            commentLikeRepository.save(like);
        }
        return commentLikeRepository.countByCommentId(commentId);
    }

    public boolean alreadyLikedComment(Long commentId, String userName) {
        Long userId = userRepository.findByUsername(userName).getId();
        return commentLikeRepository.existsByUserIdAndCommentId(userId, commentId);
    }

    public long getCommentLikes(Long id) {
        return commentLikeRepository.countByCommentId(id);
    }

    public List<CommentInfo> getVideoComments(Long id) {
        List<CommentEntity> comments = commentRepository.findByVideoIdOrderByCommentTimeDesc(id);
        return mapCommentEntitiesToCommentInfos(comments);
    }

    public List<CommentInfo> addComment(Long videoId, String username, String content) {
        CommentEntity comment = new CommentEntity();
        comment.setVideoId(videoId);
        comment.setUserId(userRepository.findByUsername(username).getId());
        comment.setContent(content);
        comment.setCommentTime(Timestamp.from(Instant.now()));
        commentRepository.save(comment);
        return mapCommentEntitiesToCommentInfos(commentRepository.findByVideoIdOrderByCommentTimeDesc(videoId));
    }

    public void removeComment(Long commentId) {
        commentRepository.deleteById(commentId);
        commentLikeRepository.deleteByCommentId(commentId);
    }

    public long countVideoComments(Long videoId) {
        return commentRepository.countByVideoId(videoId);
    }

    private List<CommentInfo> mapCommentEntitiesToCommentInfos(List<CommentEntity> entities) {
        List<CommentInfo> result = new ArrayList<>();
        entities.forEach(commentEntity -> result.add(mapCommentEntityToCommentInfo(commentEntity)));
        return result;
    }

    private CommentInfo mapCommentEntityToCommentInfo(CommentEntity entity) {
        return new CommentInfo(entity.getId(), userRepository.findUserById(entity.getUserId()).getUsername(), entity.getVideoId(), entity.getContent(), entity.getCommentTime());
    }

    private List<VideoInfo> mapVideoEntitiesToVideoInfos(List<VideoEntity> list) {
        List<VideoInfo> result = new ArrayList<>();
        list.forEach(videoEntity -> result.add(mapVideoEntityToVideoInfo(videoEntity)));
        return result;
    }

    private VideoInfo mapVideoEntityToVideoInfo(VideoEntity videoEntity) {
        return new VideoInfo(videoEntity.getId(), videoEntity.getTitle(), userRepository.findUserById(videoEntity.getCreatorId()).getUsername(), videoEntity.getViews(), videoEntity.getUploadedTime());
    }
}
