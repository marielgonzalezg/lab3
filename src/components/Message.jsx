import { useEffect, useState, useRef } from "react"

export const Message = () => {
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const [submittedData, setSubmittedData] = useState(null);
    const matriculaRef = useRef();

    useEffect(() => {
        const onMouseMove = ({ x, y }) => {
            // const coords = { x, y };
            setCoords({ x, y })
        }
        window.addEventListener('mousemove', onMouseMove)
return () => {
            window.removeEventListener('mousemove', onMouseMove)
}
    }, []);

    return(
        <>
        <h3>Usuario ya existe</h3>
        {JSON.stringify(coords)}
        </>
    )
}