INSERT INTO user_entity (id, username, password, is_activated, last_login_time, token)
VALUES (999999, 'admin', 'admin', true, CURRENT_TIMESTAMP, NULL);

INSERT INTO user_entity (id, username, password, is_activated, last_login_time, token)
VALUES (999998, 'anotherUser', 'anotherUser', true, CURRENT_TIMESTAMP, NULL);

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999999, 'Cat Club',  999998, 96, '2023-06-08T13:51:01.433Z',
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Cat-Club-shorts30-viral-catclub-shorts28_Media_tY4FtT2whtc_001_720p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201736.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999998, 'Cat-s-Can-t-Mad-Drift',  999998, 321, '2026-01-09T13:51:01.433Z',
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Cat-s-Can-t-Mad-Drift-Cats-Shorts_Media_-z3ZPY5Vjug_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201515.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999997, 'Cat-trying-to-copy-james-doakes',  999998, 5321,'2022-06-09T13:51:01.433Z',
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Cat-trying-to-copy-james-doakes-shorts-c_Media_isfxSEAJlvc_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201747.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999996, 'Catnip-Toys-Your-Feline-Friend-Can-t-Res',  999998, 431,'2024-06-09T13:51:01.433Z',
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Catnip-Toys-Your-Feline-Friend-Can-t-Res_Media_CAi5hgZBt2E_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201637.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999995, 'Funny-animals-2023-Funniest-Cats-and-Dog',  999999, 632,'2026-01-09T13:51:01.433Z',
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Funny-animals-2023-Funniest-Cats-and-Dog_Media_HCYYD1bmldo_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201801.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999994, 'My-Worst-Purchase-cat-cats',  999999, 421,CURRENT_TIMESTAMP,
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_My-Worst-Purchase-cat-cats_Media_yBxETeGO-JU_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201601.png'));

INSERT INTO video_entity(id, title, creator_id, views, uploaded_time, video_content, thumbnail )
VALUES (999993, 'Wait-Why-Is-This-Cat-Wetting-His-Head-sh',  999999, 74,CURRENT_TIMESTAMP,
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Wait-Why-Is-This-Cat-Wetting-His-Head-sh_Media_GSiQsinP1hk_001_1080p.mp4'),
        FILE_READ('/home/yim/projects/MeTube/src/main/resources/thumbnails/Screenshot_20260613_201354.png'));

INSERT INTO comment_entity(id, user_Id, video_Id, content, comment_Time)
VALUES (999999, 999999, 999999, 'God, cats are so damn cute', '2026-01-09T13:51:01.433Z');

INSERT INTO comment_entity(id, user_Id, video_Id, content, comment_Time)
VALUES (999998, 999998, 999999, 'She''s insanely adorable', '2025-01-09T13:51:01.433Z');