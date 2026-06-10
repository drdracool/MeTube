import { useParams } from "react-router";

export default function VideoPage() {
    const { videoId } = useParams();
    return (
        <h1>{videoId}</h1>
    )
}