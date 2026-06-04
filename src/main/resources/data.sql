INSERT INTO user_entity (id, username, password, is_activated, last_login_time, token)
VALUES (999999, 'admin', 'admin', true, CURRENT_TIMESTAMP, NULL);

INSERT INTO video_entity(id, title, creator_id, uploaded_time, video_content )
VALUES (999999, 'Cute Cat',  999999, CURRENT_TIMESTAMP, FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Cat-Club-shorts30-viral-catclub-shorts28_Media_tY4FtT2whtc_001_720p.mp4'));