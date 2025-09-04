"use client";
import { Page } from "@/components/Page";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";

const videoConstraints = {
  width: 100,
  height: 200,
  facingMode: "user",
};

export default function LaunchParamsPage() {
  const webcamRef = useRef<Webcam>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setPhotos((prev) => [imageSrc, ...prev]);
      }
    }
  }, [webcamRef]);
  return (
    <Page>
      <Webcam
        audio={false}
        height={200}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={100}
        videoConstraints={videoConstraints}
      />
      <button onClick={capture}>Capture photo</button>
      {photos.map((photo, index) => (
        <Image alt={"kek"} src={photo} key={index} width={100} height={200} />
      ))}
    </Page>
  );
}
