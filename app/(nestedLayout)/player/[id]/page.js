"use client"

import AudioPlayer from "@/components/AudioPlayer";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";



export default function PlayerPage() {
    const { id } = useParams();
    const [book, setBook] = useState({})

    async function playerData() {
        const { data } = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`)
        setBook(data)
    }

    useEffect(() => {
        playerData();
    }, [])
    

    return (
        <main>
            <div className="summary">
                <div className="audio__book--summary" style={{ fontSize: "16px"}}>
                    <div className="audio__book--summary-title">{book.title}</div>
                    <div className="audio__book--summary-text">{book.summary}</div>
                </div>
                <AudioPlayer book={book} />
            </div>
        </main>
    )
}