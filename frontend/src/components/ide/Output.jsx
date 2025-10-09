import { useSearchParams } from "react-router-dom";

export const Output = () => {
    const [searchParams] = useSearchParams();
    const replId = searchParams.get("replId") ?? "";
    const INSTANCE_URI = `http://localhost:8080/app/${replId}`;
    // const INSTANCE_URI = `http://${replId}.autogpt-cloud.com`;
    console.log("INSTANCE_URI", INSTANCE_URI);

    return (
        <div style={{ height: "40vh", background: "white" }}>
            <iframe width={"100%"} height={"100%"} src={`${INSTANCE_URI}`} />
        </div>
    );
};
