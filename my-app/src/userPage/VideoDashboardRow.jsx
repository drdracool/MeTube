import "./VideoDashboardRow.css"
import { useNavigate } from "react-router";

export default function VideoDashboardRow({videoInfo, setEditModalVideoInfo=null}) {
    const navigate = useNavigate();
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + videoInfo.id.toString();

    return (
        <div className="tableRow" onClick={() => {
            if (setEditModalVideoInfo) {
                setEditModalVideoInfo(videoInfo);
            } else {
                navigate(`/videos/${videoInfo.id}`)
            }
        }}>
            <div className="videoCell">
                <div className="tableThumbnailContainer">
                    <img src={`${imgLink}?${new Date().getTime()}`} className="tableThumbnail"/>
                </div>
                <div className="tableTitle">
                    {limitTitleLength(videoInfo.title)}
                </div>
            </div>
            <div className="tableUploadedTime">
                {formatDate(videoInfo.uploadedTime)}
            </div>
            <div className="tableViews">
                {videoInfo.views}
            </div>
        </div>
    )
}

function limitTitleLength (title) {
    if (title.length > 34) {
        return title.substring(0, 31) + "...";
    } else {
        return title;
    }
}

function formatDate(date) {
    const uploadedDate = new Date(Date.parse(date));
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return uploadedDate.getDate() + " " + monthNames[uploadedDate.getMonth()] + " " + uploadedDate.getFullYear();
}