import {useState} from "react";
import "./Home.css";

function Home() {

  const [emoji,setEmoji]=useState("🐵");
  const [sliderValue,setSliderValue]=useState(50);
  const [Bgcolor,setBgColor]=useState("pink");
  const [angle,setAngle]=useState(0);


  return (
    <div className="min-h-screen w-full bg-white relative">

  <div
    className="absolute inset-0 z-0"
   style={{
      zIndex: 0,
      backgroundImage: `
        radial-gradient(125% 125% at 50% 90%, #ffffff 40%, #14b8a6 100%)
      `,
      backgroundSize: "100% 100%",
}}
    
  />
      <div style={{ position: "relative", zIndex: 1 }}>
<h1 className="header">Zoo Emoji maker playing with emojis using <span
className="header-highlight"> useState </span>
</h1>
<p className="app-description" >
  Create, customize, and play with your favourite ANIMAL emojis. Choose your favorite, pick a color, and adjust the size!


</p>
      <div className="emoji-container"
      style={{
       fontSize:`${sliderValue}px`,
       backgroundColor:Bgcolor,
       //transform: `rotate(${angle}deg)`,
       }}
       >
        <span style={{transform:`rotate(${angle}deg)`,}}
        className="emoji">
          
          {emoji}

        </span>
       
        
        </div>

      <div className="slider-container">
       {sliderValue}

        <input type="range" min="0" max="100" className="slider"
        onChange={(e) =>{
          setSliderValue(e.target.value);
        }}
        value={sliderValue}
        />
      </div>

      <div className="angle-container">
        <img src="https://cdn-icons-png.flaticon.com/128/1330/1330172.png" alt="rotate" className="rotate-image"
        onClick={()=>{ void
        setAngle(angle + 45);
        }}/>
      </div>
     
     
     <div className="emoji-picker">

     <div 
     className="emoji-option" 
     onClick={()=>{
      setEmoji("🐨");
     }}
     >
      🐨
     </div>

     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🦊");
     }}
     >🦊</div>
    
    
     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🐱");
     }}
     >🐱</div>

     
     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🐶");
     }}
     >🐶</div>

     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🐻");
     }}
     >🐻</div>

     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🐼");
     }}
     >🐼</div>

     <div className="emoji-option"
     onClick={()=>{
      setEmoji("🐻‍❄");
     }}
     >🐻‍❄ </div>



  </div>
  <div className="color-picker"> 

   <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#aa70ccff");
     }}
     >
      #aa70ccff
    
    
     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
     setBgColor("#1aa279ff");
     }}
     >
      #1aa279ff
     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#E2A2C7");
     }}
     >
      #E2A2C7
     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#54F1E1");
     }}
     >
      #54F1E1
      </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#75c407ff");
     }}
     >
      #75c407ff

     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#56599eff");
     }}
     >
      #56599eff
     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#94bc69ff");
     }}
     >
      #94bc69ff
     </div>

     <div 
     className="emoji-option" 
     onClick={()=>{
      setBgColor("#0f042aff");
     }}
     >
      #0f042aff

     </div>
    </div>
     </div>
     </div>
  

 
  );
}

export default Home;