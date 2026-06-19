import "./VideoDashboardRow.css"

export default function VideoDashboardRow({videoInfo}) {
    console.log(videoInfo);
    
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + videoInfo.id.toString();

    return (
        <div className="tableRow">
            <div className="videoCell">
                <div className="tableThumbnailContainer">
                    <img src={imgLink} className="tableThumbnail"/>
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
    if (title.length > 39) {
        return title.substring(0, 36) + "...";
    } else {
        return title;
    }
}

function formatDate(date) {
    const uploadedDate = new Date(Date.parse(date));
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return uploadedDate.getDate() + " " + monthNames[uploadedDate.getMonth()] + " " + uploadedDate.getFullYear();
}