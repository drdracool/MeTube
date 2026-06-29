import "./SubscriptionButton.css"
import { GoBell } from "react-icons/go";

export default function SubscriptionButton({status}) {
    if (status == 0) {
        return <NotSubscribed />;
    } else if (status == 1) {
        return <SubscribedShort />;
    }
}

const NotSubscribed = () => {
    return (
        <button className="notSubscribedButton subscribeButton">Subscribe</button>
    )
}

const SubscribedShort = () => {
    return (
        <button className="subScribedLong subscribeButton">
            <GoBell />
            <span>Subscribed</span>
        </button>
    )
}