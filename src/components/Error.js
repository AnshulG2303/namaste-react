import { useRouteError } from "react-router-dom";
const Error = () => {
    const err = useRouteError();
    return(
        <div>
            <h1>Oops!!</h1>
            <h2>It's Not you It's Us We will be back Soon</h2>
            <h3>{err.status}:{err.statusText}</h3>
        </div>
    )
}
export default Error;