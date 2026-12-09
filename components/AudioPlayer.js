"use client";

import { useAudioPlayerContext } from "@/context/AudioPlayerContext";
import { useCallback, useEffect, useRef } from "react";
import { AiFillPauseCircle, AiFillPlayCircle } from "react-icons/ai";
import { MdForward10, MdReplay10 } from "react-icons/md";

export default function ({ book }) {
  const {
    audioRef,
    isPlaying,
    setIsPlaying,
    progressBarRef,
    timeProgress,
    setTimeProgress,
    duration,
    setDuration,
  } = useAudioPlayerContext();
  const playAnimationRef = useRef(null);

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime += 10;
      updateProgress();
    }
  };
  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime -= 10;
      updateProgress();
    }
  };

  const updateProgress = useCallback(() => {
    if (audioRef.current && progressBarRef.current && duration) {
      const currentTime = audioRef.current.currentTime;
      setTimeProgress(currentTime);
      progressBarRef.current.value = currentTime.toString();
      progressBarRef.current.style.setProperty(
        "--range-progress",
        `${(currentTime / duration) * 100}%`,
      );
    }
  }, [duration, setTimeProgress, audioRef, progressBarRef]);

  const startAnimation = useCallback(() => {
    if (audioRef.current && progressBarRef.current && duration) {
      const animate = () => {
        updateProgress();
        playAnimationRef.current = requestAnimationFrame(animate);
      };
      playAnimationRef.current = requestAnimationFrame(animate);
    }
  }, [updateProgress, duration, audioRef, progressBarRef]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
      startAnimation();
    } else {
      audioRef.current?.pause();
      if (playAnimationRef.current !== null) {
        cancelAnimationFrame(playAnimationRef.current);
        playAnimationRef.current = null;
      }
      updateProgress();
    }
    return () => {
      if (playAnimationRef.current !== null) {
        cancelAnimationFrame(playAnimationRef.current);
      }
    };
  }, [isPlaying, audioRef, startAnimation, updateProgress]);

  const onLoadedMetadata = () => {
    const seconds = audioRef.current?.duration;
    if (seconds !== undefined) {
      setDuration(seconds);
      if (progressBarRef.current) {
        progressBarRef.current.max = seconds.toString();
      }
    }
  };

  const handleProgressChange = () => {
    if (audioRef.current && progressBarRef.current) {
      const newTime = Number(progressBarRef.current.value);
      audioRef.current.currentTime = newTime;
      setTimeProgress(newTime);
      progressBarRef.current.style.setProperty(
        "--range-progress",
        `${(newTime / duration) * 100}%`,
      );
    }
  };

  const formatTime = (time) => {
    if (typeof time === "number" && !isNaN(time)) {
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);

      const formatMinutes = minutes.toString().padStart(2, "0");
      const formatSeconds = seconds.toString().padStart(2, "0");
      return `${formatMinutes}:${formatSeconds}`;
    }
    return "00:00";
  };

  return (
    <div className="audio__wrapper">
      <audio
        src={book.audioLink}
        ref={audioRef}
        onLoadedMetadata={onLoadedMetadata}
      ></audio>

      <div className="audio__track--wrapper">
        <figure className="audio__track--image-mask">
          <figure>
            <img className="book__image player-img" src={book.imageLink}></img>
          </figure>
        </figure>
        <div className="audio__track--details-wrapper">
          <div className="audio__track--title">{book.title}</div>
          <div className="audio__track--author">{book.author}</div>
        </div>
      </div>

      <div className="audio__controls--wrapper">
        <div className="audio__controls">
          <button onClick={skipBackward} className="audio__controls--btn">
            <MdReplay10 color="white" size={36} />
          </button>
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="audio__controls--btn audio__controls--btn-play"
          >
            {isPlaying ? (
              <AiFillPauseCircle size={40} />
            ) : (
              <AiFillPlayCircle size={40} />
            )}
          </button>
          <button onClick={skipForward} className="audio__controls--btn">
            <MdForward10 color="white" size={36} />
          </button>
        </div>
      </div>

      <div className="audio__progress--wrapper">
        <div className="audio__time">{formatTime(timeProgress)}</div>
        <input
          ref={progressBarRef}
          onChange={handleProgressChange}
          type="range"
          className="audio__progress--bar"
          defaultValue={0}
          max={duration || 0}
          style={{
            "--range-progress": `${duration ? (timeProgress / duration) * 100 : 0}%`,
          }}
        />
        <div className="audio__time">{formatTime(duration)}</div>
      </div>
    </div>
  );
}
