# A Youtube style video streaming website with ancient Egyptian color palette<br>

## Features
- Sign in System
- Authorization
- Stream videos with customized control bar
- Search
- Comment and like
- Subscribe to other channels
- Create, edit and delete your own videos
- Creator dashboard
- [Ancient Egyptian color palette](https://www.schemecolor.com/egyptian-art-color-scheme.php)

## Tech Stack
- Frontend: React<br>
- Backend: Spring Boot<br>
- Database: H2 Database engine<br>
<img width="3788" height="2103" alt="image" src="https://github.com/user-attachments/assets/fabe276b-5a6b-4f82-a5e1-692fe2f67586" />
<br>

## Overview
### Homepage
<img width="3788" height="2103" alt="image" src="https://github.com/user-attachments/assets/fabe276b-5a6b-4f82-a5e1-692fe2f67586" /><br>
### Sign in System <br>
|Feature|Screenshot|
|---|---|
| Log in  | <img width="3788" height="2103" alt="image" src="https://github.com/user-attachments/assets/1ca36dd3-5546-422b-880c-c0e9c9ae8a0b" />|
| Sign up|<img width="3788" height="2103" alt="image" src="https://github.com/user-attachments/assets/08e33f4e-77f7-4707-96ab-dd222b983375" />|
|Log out| <img width="673" height="315" alt="image" src="https://github.com/user-attachments/assets/aec94e5d-7660-421a-a615-8afdd4000c36" />|

### Authentication
We use server-side validation to secure API endpoints requiring authentication, paired with frontend checks to conditionally display UI elements based on the user's login status.

Example:
| Scenario  | Screenshot |
|---|---|
|Before login| <img width="1247" height="231" alt="image" src="https://github.com/user-attachments/assets/9aef23bd-8ea5-4499-960f-4501b041c5aa" />|
| After login |<img width="1285" height="243" alt="image" src="https://github.com/user-attachments/assets/ca507725-7a7d-40dd-bc62-8ca5a1812156" />|


### Stream videos with customized control bar
<img width="3802" height="1486" alt="image" src="https://github.com/user-attachments/assets/6620e96c-d2fd-42a5-8365-620baafc90ac" />

Our video control supports:
- Pause / Resume
- Volume control
- Progress bar and time display
- Fullscreen <br>


| Feature  | Screenshot |
|---|---|
|Click on the volume button to easily mute and unmute| <img width="545" height="111" alt="image" src="https://github.com/user-attachments/assets/e03258b6-70b9-4922-9076-c2a3c37b501c" />|
| Hover on the volume button for the volume control bar to expand|<img width="699" height="108" alt="image" src="https://github.com/user-attachments/assets/3d7ff40d-171d-4238-8eaa-18b0feee6cab" />|
|Click on the time display to shift between played time / left time |<img width="541" height="119" alt="image" src="https://github.com/user-attachments/assets/540078de-12d7-400f-9b74-c943d6daf2ed" />|<br>


### Search
Use can search with multiple keywords, and the server will return all videos whose title contains all the keywords.<br>

<img width="3796" height="1778" alt="image" src="https://github.com/user-attachments/assets/1ca428f0-9475-40f5-aaf5-85a1cc365b45" />

### Comment and like
Our service supports:
- Like / Unlike a video and remember which video you have liked
- Like / Unlike a comment and remember which comment you have liked
- Delete a comment if you are the commentor or the owner of the video
<img width="3804" height="1070" alt="image" src="https://github.com/user-attachments/assets/e84a5bc3-21a0-4553-9dd3-01ce0a36a52b" />


### Subscribe to other channels
Our service supports subscribe / unsubscribe other channels.
| Scenario  | Screenshot |
|---|---|
|Not subscribed| <img width="852" height="206" alt="image" src="https://github.com/user-attachments/assets/cd615e92-17ce-4d95-b128-0ac92fa160f6" />|
| Subcribed |<img width="877" height="236" alt="image" src="https://github.com/user-attachments/assets/f1411e36-2beb-4201-95dc-fa30d4bdd0cf" />|
### Create and edit videos

| Scenario  | Screenshot |
|---|---|
|Create| <img width="3804" height="2077" alt="image" src="https://github.com/user-attachments/assets/28e44c91-5a68-4776-961c-fd39bf6185a7" />|
| Edit |<img width="3806" height="2083" alt="image" src="https://github.com/user-attachments/assets/0336d58c-fa76-473e-a8ee-e7451fd06126" />|
### Creator dashboard
<img width="3777" height="2077" alt="image" src="https://github.com/user-attachments/assets/9f292955-7bae-4c2f-9ccb-b89f35b36c99" />




