
import { useRef } from "react";
import samplevideo  from'./assets/samplevideo/video.mp4'

const VideoController=()=>{

const videoRef=useRef(null);

const handleplay=()=>{
  videoRef.current.play();

};

const handlepause=()=>{
   videoRef.current.pause();

};

const handleseekforward=()=>{
  videoRef.current.currentTime+=10;
};

const handleseekbackward=()=>{
  videoRef.current.currentTime-=10;

};


return(
  <div>
    <video 
    src={samplevideo}
      ref={videoRef}
      width="200"
      controls={false}
      />
   
    <button onClick={handleplay}>play</button>
    <button onClick={handlepause}>pause</button>
    <button onClick={handleseekforward}>seek forward</button>
    <button onClick={handleseekbackward}>seek backward</button>
    
  </div>

)
}



export default VideoController;