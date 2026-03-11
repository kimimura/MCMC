<div class="video-intro-container">
  <!-- The invisible checkbox that acts as our click trigger -->
  <input type="checkbox" id="video_check" class="video-toggle">
  
  <!-- Outer circle containing the video -->
  <div class="video-circle">
    <!-- Replace 'assets/video/hero-3.mp4' with your actual video path -->
    <video src="assets/video/hero-3.mp4" loop muted autoplay playsinline></video>
  </div>

  <!-- The text labels -->
  <div class="video-title-wrap">
    <h4 class="video-title watch-title">Watch <span>video intro</span></h4>
    <h4 class="video-title close-title">Close <span>video intro</span></h4>
  </div>
</div>

/* Container for the whole component */
.video-intro-container {
  display: flex;
  align-items: center;
  position: relative;
  width: 300px;
  height: 200px;
  font-family: inherit;
  z-index: 99;
}

/* The expanding circle that holds the video */
.video-circle {
  width: 130px;
  height: 130px;
  position: absolute;
  left: 0;
  /* Clips the rectangular video down to a perfect circle */
  clip-path: circle(65px at center);
  transition: clip-path 0.4s ease;
  z-index: 1;
}

/* The little black and green play arrow overlay */
.video-circle::before {
  content: "▶";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  background-color: #111;
  color: #c9f31d;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  z-index: 2;
  /* Nudges the play triangle visually to the center */
  padding-left: 3px; 
}

/* Make sure the video fills the container nicely */
.video-circle video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* The Invisible Checkbox over the circle */
.video-toggle {
  position: absolute;
  left: 0;
  width: 130px; 
  height: 130px;
  border-radius: 50%;
  opacity: 0;
  cursor: pointer;
  z-index: 10;
}

/* Text Styling */
.video-title-wrap {
  margin-left: 150px;
  text-transform: uppercase;
}
.video-title {
  margin: 0;
  font-size: 16px;
  line-height: 1.3;
}
.video-title span {
  display: block;
  font-size: 18px;
  font-weight: 700;
}
.close-title {
  display: none;
}

/* ========= INTERACTIONS ========= */

/* 1. When hovering the circle, make it slightly larger */
.video-toggle:hover ~ .video-circle {
  clip-path: circle(70px at center);
}

/* 2. When clicked (checked), expand the clip-path to fill the screen */
.video-toggle:checked ~ .video-circle {
  position: fixed;
  top: 0; 
  left: 0;
  width: 100vw; 
  height: 100vh;
  clip-path: circle(100vw at center);
  z-index: 999;
}

/* 3. Hide the little play arrow overlay when playing full screen */
.video-toggle:checked ~ .video-circle::before {
  display: none; 
}

/* 4. Make the invisible toggle fill the screen too, so clicking anywhere closes it */
.video-toggle:checked {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0; 
  left: 0;
  border-radius: 0;
  z-index: 1000;
}

// This just swaps the text from "WATCH" to "CLOSE" when clicked
const videoCheck = document.getElementById("video_check");
const titleWatch = document.querySelector(".watch-title");
const titleClose = document.querySelector(".close-title");

if (videoCheck) {
  videoCheck.addEventListener("change", function () {
    if (this.checked) {
      titleWatch.style.display = "none";
      titleClose.style.display = "block";
    } else {
      titleWatch.style.display = "block";
      titleClose.style.display = "none";
    }
  });
}
