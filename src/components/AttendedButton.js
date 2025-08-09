'use client'

const { Button } = require("flowbite-react");
const { useRouter } = require("next/navigation");

const AttendedButton = ({ id }) => {

    const { refresh } = useRouter();

    const handleAttended = () => {
        fetch("/api/attendance?id="+id,{ method: "PUT" }).then(result => {
            result.json().then(re => {
                refresh();
            })
        })
    }

    return (
        <button className="bg-transparent rounded-full cursor-pointer hover:bg-gray-300" onClick={e => handleAttended()}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-14">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
        </button>
    );
}

export default AttendedButton;