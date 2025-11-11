var recordedAudioBlob = null;
var recordedVideoBlob = null;

document.addEventListener('DOMContentLoaded', function () {
    const audioRecorder = document.getElementById('audioContainer');
	const audioStartButton = document.getElementById("audioStartButton");
	const videoRecorder = document.getElementById('videoRecorder');
	const videoStartButton = document.getElementById('videoStartButton');
	const pauseIcon = document.getElementById('pauseIcon');
	const resumeIcon = document.getElementById('resumeIcon');
	//const stopIcon = document.getElementById('stopIcon');
	const cancelIcon = document.getElementById('cancelIcon');
	const videoPreview = document.getElementById('videoPreview');
	const overLayId=document.getElementById('overlayId');
	const cancelRecordingModal = document.getElementById("cancelRecordingConfirmation"); // Modal
    const confirmCancel = document.getElementById("confirmCanel"); // Yes button
    const closeModal = document.getElementById("closeModal"); // No button
	const audioVideoDuration = $('#audioVideoDuration').val(); // No button
	

	let audioStream;
    let mediaRecorderAudio;
    let mediaRecorderVideo;
    let audioChunks = [];
    let videoChunks = [];
    let recordingTimeout;
	let recordedVideoBlob = null;
	let isPaused = false;
	let stream = null;
	let seconds = 0;
	let recordingInterval = null;
	let maxRecordingTime;
	// Configurable recording time in seconds 
	if(audioVideoDuration){
		maxRecordingTime=audioVideoDuration * 60;
	}else{
		maxRecordingTime=5 * 60; //(Default time 5 min)
	}
	let warningThreshold = 20; // 20 seconds warning before stopping
	let warningDisplayed = false;

    // Set initial button states
   /* if (answeringMode.value === 'Audio') {
        audioStartButton.disabled = false;
        audioStopButton.disabled = true;
    } else {
        videoStartButton.disabled = false;
        videoStopButton.disabled = true;
    }*/

	// Create timer display and append it to the body
	// Create timer display
	// Check if timer already exists
	let timerDisplay = document.getElementById("timerDisplay");

	if (!timerDisplay) {
	    timerDisplay = document.createElement("div");
	    timerDisplay.id = "timerDisplay";
	}

	// Common Timer Styles
	timerDisplay.style.position = "absolute"; // Inside container
	timerDisplay.style.fontSize = "14px";
	timerDisplay.style.textAlign = "center";
	timerDisplay.style.color = "white";
	timerDisplay.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
	timerDisplay.style.padding = "0px 11px";
	timerDisplay.style.borderRadius = "5px";
	timerDisplay.style.fontWeight = "bold";
	timerDisplay.style.zIndex = "9999";

	// Check if it's video or audio recorder
	if (typeof videoRecorder !== "undefined" && videoRecorder) {
	    // Video Recorder: Timer should be hidden initially
	    timerDisplay.style.top = "415px";
	    timerDisplay.style.left = "50%";
	    timerDisplay.style.transform = "translateX(-50%)";
	    timerDisplay.style.display = "none"; // Hidden initially for video
	    document.body.appendChild(timerDisplay); // Keep it in body for video
	} else {
	    // Audio Recorder: Attach timer inside the audio container
	    let audioContainer = document.querySelector(".audio-container");
	    if (audioContainer) {
	        audioContainer.appendChild(timerDisplay);
	    }

	    // Timer position inside the audio container
	    timerDisplay.style.bottom = "2px"; 
	    timerDisplay.style.right = "6px"; 
	    timerDisplay.style.display = "block"; // Show timer for audio
	}

	// Initialize Timer Display with "00:00:00"
	timerDisplay.textContent = "00:00:00";

	

	let warningTimeout; // Global timeout reference

	function showErrorMsg(message, type) { // Added 'type' parameter
	    let warningMessage = document.getElementById("warningMessage");

	    if (!warningMessage) {
	        warningMessage = document.createElement("div");
	        warningMessage.id = "warningMessage";
	        warningMessage.style.position = "fixed";
	        warningMessage.style.left = "50%";
	        warningMessage.style.transform = "translateX(-50%)";
	        warningMessage.style.padding = "10px 20px";
	        warningMessage.style.borderRadius = "5px";
	        warningMessage.style.fontWeight = "bold";
	        warningMessage.style.zIndex = "9999";
	        warningMessage.style.opacity = "0"; // Initially hidden
	        warningMessage.style.transition = "opacity 0.5s ease-in-out";
	        document.body.appendChild(warningMessage);
	    }

	    // Apply different CSS for Audio and Video
	    if (audioStream) {
	        warningMessage.style.fontSize = "15px";
	        warningMessage.style.bottom = "166px";
	        warningMessage.style.top = "auto";
	    } else {
			warningMessage.style.backgroundColor = "rgba(128, 128, 128, 0.8)";
			warningMessage.style.boxShadow = "0px 0px 8px rgba(0, 0, 0, 0.4)"; // Smooth shadow
	        warningMessage.style.fontSize = "10px";
	        warningMessage.style.top = "10px";
	        warningMessage.style.marginTop = "363px";
	    }

	    // Apply different colors for different messages
	    if (type === "warning") {
	        warningMessage.style.color = "orange"; // Orange for warning
	    } else if (type === "error") {
	        warningMessage.style.color = "red"; // Red for error
	    }

	    // Reset any previous timeout
	    clearTimeout(warningTimeout);

	    // Set message and show with fade effect
	    warningMessage.textContent = message;
	    warningMessage.style.opacity = "1";

	    // Automatically hide message after 7 seconds
	    warningTimeout = setTimeout(() => {
	        warningMessage.style.opacity = "0"; // Fade out
	    }, 7000);
	}



	
	function startRecordingTimer() {
	    if (typeof videoRecorder !== "undefined" && videoRecorder) {
	        timerDisplay.style.display = "block"; // Show timer for video recording
	    }

	    clearInterval(recordingInterval); // Clear any existing timer
	    seconds = 0; // Reset timer
	    isPaused = false;
	    warningDisplayed = false;
	    updateTimerDisplay();

	    recordingInterval = setInterval(timerLogic, 1000); // Use one common function
	}

	function timerLogic() {
	    if (!isPaused) {
	        seconds++;
	        updateTimerDisplay();

	        // Warning message logic
	        if (!warningDisplayed && seconds >= maxRecordingTime - warningThreshold) {
	            showErrorMsg("⚠️ Alert: 20 seconds remaining.", "warning"); // Orange color
	            warningDisplayed = true;
	        }

	        // Stop recording automatically when time exceeds max limit
	        if (seconds >= maxRecordingTime) {
	            showErrorMsg("Recording stopped: Max time limit reached.", "error"); // Red color
				if(audioStartButton){
					audioStartButton.classList.remove('recording');
				}
			//	disableIcon(stopIcon);
	            stopRecording();
	        }
	    }
	}



	function updateTimerDisplay() {
	    const hours = Math.floor(seconds / 3600);
	    const minutes = Math.floor((seconds % 3600) / 60);
	    const displaySeconds = seconds % 60;

	    timerDisplay.textContent = `${hours < 10 ? '0' : ''}${hours}:` +
	                               `${minutes < 10 ? '0' : ''}${minutes}:` +
	                               `${displaySeconds < 10 ? '0' : ''}${displaySeconds}`;
	}


	function stopRecordingTimer() {
	    clearInterval(recordingInterval); // Stop the timer
	    recordingInterval = null; // Reset interval reference
	    isPaused = false;
	    seconds = 0; // Reset time
	    updateTimerDisplay(); // Ensure it resets before hiding
	    setTimeout(() => {
	        timerDisplay.style.display = 'none'; // Hide with slight delay to ensure proper UI update
	    }, 100);
	}

	// Ensure stopRecording() function exists to handle media recording stop
	function stopRecording() {
	    stopRecordingTimer();
	    console.log("Recording stopped.");

	    if (mediaRecorderAudio && mediaRecorderAudio.state === "recording") {
	        mediaRecorderAudio.stop();
			stopVisualizer(); // Stop waves when recording stops
			showAudioPlayer();
		//	stopIcon.addEventListener("click", stopRecording);
			
	    }
	    if (mediaRecorderVideo && mediaRecorderVideo.state === "recording") {
	        mediaRecorderVideo.stop();
		//	stopIcon.addEventListener("click", stopRecording);
	    }

	    // Reset warning state when recording stops
	    warningDisplayed = false;

	    disableIcon(resumeIcon);
	    disableIcon(pauseIcon);
	    enableIcon(cancelIcon);

	  /*  if (stopIcon) {
	        stopIcon.disabled = true;
	    }*/
	}


	// Attach event listener to stop button
	/*if (stopIcon) {
	    stopIcon.addEventListener("click", stopRecording);
	}
	*/
	function disableIcon(icon) {
	    icon.style.pointerEvents = "none"; // Prevent clicks
	    icon.style.opacity = "0.5"; // Reduce visibility
	}

	function enableIcon(icon) {
	    icon.style.pointerEvents = "auto"; // Allow clicks
	    icon.style.opacity = "1"; // Restore visibility
	}

    function showCountdown(duration, callback) {
        const overlay = document.createElement('div');
        overlay.id = 'countdownOverlay';
        overlay.style.position = 'fixed';
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.75)';
        overlay.style.zIndex = 9999;
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.color = '#fff';
        overlay.style.fontSize = '5rem';
        overlay.style.fontWeight = 'bold';
        overlay.style.pointerEvents = 'none';
        document.body.appendChild(overlay);

        let counter = duration;
        overlay.textContent = counter;

        const countdownInterval = setInterval(() => {
            counter--;
            if (counter > 0) {
                overlay.textContent = counter;
            } else {
                clearInterval(countdownInterval);
                document.body.removeChild(overlay);
                callback();
            }
        }, 1000);
		if(videoStartButton){
		//	disableIcon(videoStartButton) // Disable button
		}else{
			//disableIcon(audioStartButton) // Disable button
		}
		
		
    }

    function removePlayback(wrapperId) {
        const playbackWrapper = document.getElementById(wrapperId);
        if (playbackWrapper) playbackWrapper.remove();
    }
	
	function showAudioPlayer() {
	    if (audioChunks.length > 0) {
	        const recordedAudioBlob = new Blob(audioChunks, { type: "audio/mp3" });
	        const audioUrl = URL.createObjectURL(recordedAudioBlob);
	        const audioPlayer = document.getElementById("audioPlayer");
	        const audioContainer = document.getElementById("audioContainer");

	        // Hide waveform container
	        audioContainer.style.display = "none";

	        // Set audio player properties
	        audioPlayer.src = audioUrl;
	        audioPlayer.controls = true;
	        audioPlayer.setAttribute("preload", "metadata");
	        audioPlayer.setAttribute("controlsList", "nodownload");

	        audioPlayer.onloadedmetadata = () => {
	            if (audioPlayer.duration === Infinity) {
	                audioPlayer.currentTime = 1e101;
	                audioPlayer.ontimeupdate = () => {
	                    audioPlayer.ontimeupdate = null;
	                    audioPlayer.currentTime = 0;
	                };
	            }
	        };

	        audioPlayer.style.display = "block";
	        audioPlayer.style.width = "250px";
	        audioPlayer.style.height = "27px";
	        audioPlayer.style.background = "#000";
	        audioPlayer.style.borderRadius = "10px";
	        audioPlayer.style.padding = "3px";
	        audioPlayer.style.boxShadow = "0px 0px 8px rgba(0, 0, 0, 0.8)";
	    }
	}
	 
	if (audioStartButton) {
	  //  let audioChunks = [];
	 //   let selectedFilesArr = [];
	    let isRecording = false;
	    let isPaused = false;
	    const canvas = document.getElementById("audioWave");
	    const canvasContext = canvas.getContext("2d");
		disableIcon(cancelIcon);
		disableIcon(pauseIcon);
		//disableIcon(stopIcon);
	    if ($('#answerFileName').val() !== "") {
	        audioStartButton.style.display = 'none';
			cancelIcon.style.display = 'none';
		//	stopIcon.style.display = 'none';
			resumeIcon.style.display = 'none';
			pauseIcon.style.display = 'none';
			audioContainer.style.display = "none"; 
			timerDisplay.style.display = "none";
	    } else {
	        audioStartButton.style.display = 'flex';
	    }
	    
	    resumeIcon.style.display = 'none';

	    audioStartButton.addEventListener('click', async () => {
			if (mediaRecorderAudio && (mediaRecorderAudio.state === 'recording' || mediaRecorderAudio.state === 'paused')){
	            // If already recording -> Stop Recording
				disableIcon(audioStartButton);
	            mediaRecorderAudio.stop();
	            stopRecordingTimer();
	            stopBlinking();
	            audioStartButton.classList.remove('recording');
	            audioStartButton.disabled = false;
	            enableIcon(cancelIcon);
				disableIcon(resumeIcon);
				disableIcon(pauseIcon);
			}else{
	        audioStartButton.classList.add('recording');
	        removePlayback('videoPlaybackWrapper');

	       // enableIcon(stopIcon);
	        enableIcon(pauseIcon);
	        
	        showCountdown(3, async () => {
	           // audioChunks = [];
			    audioStream = await navigator.mediaDevices.getUserMedia({
                   audio: {
                       sampleRate: 32000, // reduce the sample rate for smaller file size
                   }
               });
               mediaRecorderAudio = new MediaRecorder(audioStream);

	           // audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
	          //  mediaRecorderAudio = new MediaRecorder(audioStream);

	            mediaRecorderAudio.ondataavailable = event => {
	                if (event.data.size > 0) {
	                    audioChunks.push(event.data);
	                }
	            };

				mediaRecorderAudio.onstop = () => {
				    if (audioChunks.length > 0) {
				        // Clear previous file before pushing new file 🔥
				        selectedFilesArr = [];
				        const recordedAudioBlob = new Blob(audioChunks, { type: "audio/mp3" });
				        selectedFilesArr.push(recordedAudioBlob);
				        console.log("Audio File Saved:", selectedFilesArr);

				        // Now Show Audio Player
				        showAudioPlayer();
				    }
				};

	            mediaRecorderAudio.start();
	            isRecording = true;
	            isPaused = false;
	            startVisualizer(audioStream);
	           	startRecordingTimer();

	            audioStartButton.disabled = true;
	            pauseIcon.disabled = false;
	          //  stopIcon.disabled = false;
	            cancelIcon.disabled = false;
	            resumeIcon.disabled = true;
	        });
			}
	    });

		let animationFrameId; // Store the animation frame ID for stopping the animation later

		function startVisualizer(stream) {
		    // Create an audio context to process the microphone input
		    const audioContext = new AudioContext();
		    const analyser = audioContext.createAnalyser(); // Create an analyser node to get frequency data
		    const source = audioContext.createMediaStreamSource(stream); // Create an audio source from the microphone stream
		    source.connect(analyser); // Connect the audio source to the analyser

		    analyser.fftSize = 256; // Determines the frequency data resolution (256 makes sharper bars)
		    const bufferLength = analyser.frequencyBinCount; // Number of data points for visualization
		    const dataArray = new Uint8Array(bufferLength); // Array to store frequency data

		    let xOffset = 0; // Offset for continuous bar flow animation

		    function draw() {
		        if (!isRecording) return; // Stop animation if recording is not active

		        canvasContext.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas before drawing

		        analyser.getByteFrequencyData(dataArray); // Get real-time audio frequency data

		        const barWidth = 2; // Width of each frequency bar
		        const gap = 2; // Small gap between bars for sharpness
		        let x = xOffset; // Start drawing from this offset to create continuous flow

		        canvasContext.fillStyle = "#fff"; // Set bars color to white

		        for (let i = 0; i < bufferLength; i++) {
		            let barHeight = dataArray[i] / 2; // Calculate bar height based on frequency data

		            // Adjust bar height dynamically based on loudness
		            if (barHeight > 20) {
		                barHeight = dataArray[i] / 1.2; // Amplify louder sounds for sharper effect
		            } else if (barHeight < 5) {
		                barHeight = Math.random() * 2 + 1; // Generate small random pulses during silence
		            }

		            // Align bars in the middle of the canvas
		            const y = (canvas.height / 2) - (barHeight / 2);
		            
		            canvasContext.fillRect(x, y, barWidth, barHeight); // Draw the bar
		            x += barWidth + gap; // Move x position for the next bar

		            // Reset x position if it reaches canvas width to create continuous flow
		            if (x >= canvas.width) {
		                x = 0;
		            }
		        }

		        // Move bars to the left for a continuous flow effect
		        xOffset -= 1.5;
		        if (xOffset <= -barWidth - gap) {
		            xOffset = 0;
		        }

		        // Request next animation frame to keep visualization running
		        animationFrameId = requestAnimationFrame(draw);
		    }

		    draw(); // Start the visualization loop
		}

		function stopVisualizer() {
		    cancelAnimationFrame(animationFrameId); // Stop the animation loop
		    canvasContext.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
		    timerDisplay.style.display = "block"; // Show the timer display instead of visualizer
		    timerDisplay.textContent = "00:00:00"; // Reset the timer text
		}


		pauseIcon.addEventListener('click', () => {
		    if (mediaRecorderAudio && mediaRecorderAudio.state === 'recording') {
		        mediaRecorderAudio.pause();
		        isPaused = true;
		        pauseIcon.style.display = 'none';
		        resumeIcon.style.display = 'flex';
		        
				// Remove the .pta class when resume
			//	pauseIcon.classList.remove('pta');
		        
		        enableIcon(resumeIcon);

		        clearInterval(recordingInterval); // Stop the recording timer
		        cancelAnimationFrame(animationFrameId); // Stop waves
		    }
		});


		resumeIcon.addEventListener("click", () => {
		    if (mediaRecorderAudio && mediaRecorderAudio.state === "paused") {
		        mediaRecorderAudio.resume();
		        isPaused = false;
				
		        resumeIcon.style.display = "none";
		        pauseIcon.style.display = "flex";
				
				// Apply the .pta CSS class to pauseIcon
//			    pauseIcon.classList.add('pta'); 
				

		        recordingInterval = setInterval(timerLogic, 1000); // Restart the timer with common function
		        startVisualizer(audioStream);
		    }
		});




		/*stopIcon.addEventListener('click', () => {
		    audioStartButton.classList.remove('recording');
			
		    if (mediaRecorderAudio && mediaRecorderAudio.state !== 'inactive') {
		        mediaRecorderAudio.stop();
		        stopRecordingTimer();
		    }

		    mediaRecorderAudio.onstop = () => {
		        enableIcon(cancelIcon);
		     //   resumeIcon.style.display = 'none';
		     //   pauseIcon.style.display = 'inline-block';
		        audioStartButton.style.display = 'inline-block';
		        audioStartButton.disabled = false;
		        disableIcon(resumeIcon);
		        disableIcon(pauseIcon);
				disableIcon(stopIcon);
		        stopIcon.disabled = true;
		        cancelIcon.disabled = false;
				// Apply the .pta CSS class to pauseIcon
			  //  pauseIcon.classList.add('pta'); 

		        stopVisualizer(); // Stop waves when recording stops
				showAudioPlayer();
		       
		    };
		});
*/


	    cancelIcon.addEventListener("click", () => {
	        cancelRecordingModal.style.display = "block";
	    });

		confirmCancel.addEventListener("click", () => {
		    cancelRecordingModal.style.display = "none";
			timerDisplay.style.display = "block"; // Show timer for audio
			timerDisplay.textContent = "00:00:00";
		    enableIcon(audioStartButton);
		    audioStartButton.classList.remove("recording");

		    if (mediaRecorderAudio && mediaRecorderAudio.state !== "inactive") {
		        mediaRecorderAudio.stop();
		    }

		    audioChunks = [];
		    audioPlayer.src = "";
		    audioPlayer.style.display = "none"; // Hide the audio player

		    if (audioStream) {
		        audioStream.getTracks().forEach(track => track.stop());
		    }

		    // Show the audio container (waveform) again
		    const audioContainer = document.getElementById("audioContainer");
		    audioContainer.style.display = "flex"; // Make sure it's visible again

		    audioStartButton.style.display = "flex";
		    disableIcon(cancelIcon);
		  //  disableIcon(stopIcon);

		    stopVisualizer(); // Clear the waves when canceling
		});



	    closeModal.addEventListener("click", () => {
	        cancelRecordingModal.style.display = "none";
	    });
	}


	
	//if(videoRecorder){
			
	// Create REC button container
	const recButton = document.createElement('div');
	recButton.style.position = 'absolute';
	recButton.style.top = '10px';
	recButton.style.right = '10px';
	recButton.style.display = 'none'; // Hidden initially
	recButton.style.alignItems = 'center';
	recButton.style.gap = '5px';
	recButton.style.backgroundColor = 'black';
	recButton.style.color = 'white';
	recButton.style.padding = '5px 10px';
	recButton.style.borderRadius = '5px';
	recButton.style.fontSize = '14px';
	recButton.style.fontWeight = 'bold';
	//recButton.style.display = 'flex';
	recButton.style.boxShadow = '0px 2px 5px rgba(0,0,0,0.3)';

	// Create "REC" text
	const recText = document.createElement('span');
	recText.textContent = 'REC';

	// Create blinking red dot
	const blinkingLight = document.createElement('div');
	blinkingLight.style.width = '10px';
	blinkingLight.style.height = '10px';
	blinkingLight.style.backgroundColor = 'red';
	blinkingLight.style.borderRadius = '50%';

	// Append both inside the REC button
	recButton.appendChild(blinkingLight);
	recButton.appendChild(recText);

	if(videoRecorder){
	// Attach REC button to video container
	const videoContainer = document.getElementById('videoPreview').parentNode;
	videoContainer.style.position = 'relative';  // Ensure positioning context
	videoContainer.appendChild(recButton);
	}

	// Blinking animation
	const style = document.createElement('style');
	style.innerHTML = `
	    .blinking {
	        animation: blink-animation 1s infinite;
	    }
	    @keyframes blink-animation {
	        0% { opacity: 1; }
	        50% { opacity: 0; }
	        100% { opacity: 1; }
	    }
	`;
	document.head.appendChild(style);

	function startBlinking() {
	    if (mediaRecorderVideo && mediaRecorderVideo.state === 'recording') {
	        recButton.style.display = 'flex';  // Show REC button only when recording starts
	        blinkingLight.classList.add('blinking');
	    }
	}

	function stopBlinking() {
	    recButton.style.display = 'none';  // Hide REC button when recording stops
	    blinkingLight.classList.remove('blinking');
	}


	if(videoRecorder){
	    // "Paused" overlay text
	    const pausedOverlay = document.createElement('div');
	    pausedOverlay.id = 'pausedOverlay';
	    pausedOverlay.textContent = 'PAUSED';
	    pausedOverlay.style.position = 'absolute';
	    pausedOverlay.style.top = '50%';
	    pausedOverlay.style.right = '50%';
	    pausedOverlay.style.transform = 'translate(-50%, -50%)';
	    pausedOverlay.style.color = 'white';
	    pausedOverlay.style.fontSize = '2rem';
	    pausedOverlay.style.fontWeight = 'bold';
	    pausedOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
	    pausedOverlay.style.padding = '10px 20px';
	    pausedOverlay.style.borderRadius = '5px';
	    pausedOverlay.style.display = 'none'; // Hidden initially
	    videoPreview.parentNode.appendChild(pausedOverlay);

		disableIcon(cancelIcon);
		disableIcon(pauseIcon);
		//disableIcon(stopIcon);
	}
	//	disableIcon(cancelIcon);
		
	if (videoStartButton) {
				if ($('#answerFileName').val()!="") {
			        videoStartButton.style.display = 'none'; // Hide start button if a file exists
					cancelIcon.style.display = 'none';
					resumeIcon.style.display = 'none';
					pauseIcon.style.display = 'none';
					overLayId.style.display = 'none';
					videoPreview.style.display='none';
			    } else {
			        videoStartButton.style.display = 'flex'; // Show start button if no file
			    }
				 
			       resumeIcon.style.display = 'none';

			        videoStartButton.addEventListener('click', async () => {
						if (mediaRecorderVideo && (mediaRecorderVideo.state === 'recording' || mediaRecorderVideo.state === 'paused')){
							disableIcon(videoStartButton);
							mediaRecorderVideo.stop();
							stopRecordingTimer();
							stopBlinking();
							videoStartButton.classList.remove('recording');
							videoStartButton.disabled = false;
							enableIcon(cancelIcon);
							disableIcon(resumeIcon);
							disableIcon(pauseIcon);
							pausedOverlay.style.display = 'none';
						}else{
							videoStartButton.classList.add('recording');
							videoChunks = [];
							selectedFilesArr = []; // Clear the array before pushing new file
							removePlayback('videoPlaybackWrapper');
							videoStartButton.disabled = true;
							enableIcon(pauseIcon);
							showCountdown(3, async () => {
								try {
									videoStartButton.disabled = true;
						            // Detect Firefox browser
						            const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');

						                if (isFirefox) {
						                    // First, get the stream without detailed constraints
						                    stream = await navigator.mediaDevices.getUserMedia({
						                        video: true,
						                        audio: { echoCancellation: true, noiseSuppression: true }
						                    });

						                    const [videoTrack] = stream.getVideoTracks();
						                    await videoTrack.applyConstraints({
						                        width: 320,
						                        height: 180,
						                        frameRate: 15
						                    });

						                    console.log("Firefox Video Settings:", videoTrack.getSettings());

						                } else {
						                    // Chrome and other browsers
						                    stream = await navigator.mediaDevices.getUserMedia({
						                        video: { width: { ideal: 320 }, height: { ideal: 180 }, frameRate: { ideal: 15, max: 15 } },
						                        audio: { echoCancellation: true, noiseSuppression: true }
						                    });
						                }

									mediaRecorderVideo = new MediaRecorder(stream, {
										mimeType: 'video/webm; codecs=vp8,opus',
										videoBitsPerSecond: 200000
									});

									videoPreview.srcObject = stream;
									videoPreview.autoplay = true;
									videoPreview.play();

									pauseIcon.classList.add('btn-down1');
									resumeIcon.classList.add('btn-down1');
									cancelIcon.classList.add('btn-down1');

									mediaRecorderVideo.ondataavailable = (event) => {
										if (event.data.size > 0) videoChunks.push(event.data);
									};

									mediaRecorderVideo.onstop = () => {
										videoStartButton.classList.remove('recording');
										if (videoChunks.length > 0) {
											recordedVideoBlob = new Blob(videoChunks, { type: 'video/mp4' });
											selectedFilesArr.push(recordedVideoBlob);
											const recordedUrl = URL.createObjectURL(recordedVideoBlob);

											if (stream) {
												stream.getTracks().forEach(track => track.stop());
											}

											videoPreview.srcObject = null;
											videoPreview.autoplay = true;
											videoPreview.removeAttribute("autoplay");
											videoPreview.src = recordedUrl;
											videoPreview.controls = true;
											videoPreview.setAttribute('controlsList', 'nofullscreen nodownload noremoteplayback nofullscreen');
											videoPreview.disablePictureInPicture = true;
											videoPreview.load();
											const style = document.createElement('style');
											style.innerHTML = `
											    video::-webkit-media-controls-fullscreen-button { display: none !important; } /* Chrome, Safari */
											    video::-moz-fullscreen-button { display: none !important; } /* Firefox */
											    video::-ms-media-controls-fullscreen-button { display: none !important; } /* Edge */
											`;
											document.head.appendChild(style);

										} else {
											console.warn("No recorded data found.");
										}

										videoStartButton.style.display = 'flex';
										videoStartButton.disabled = false;
										pauseIcon.disabled = true;
										resumeIcon.disabled = true;
										cancelIcon.disabled = false;
										stopBlinking();
										pausedOverlay.style.display = 'none';
									};

									mediaRecorderVideo.start();
									startRecordingTimer();

									pauseIcon.style.display = 'flex';
									cancelIcon.style.display = 'flex';
									resumeIcon.style.display = 'none';
									pauseIcon.disabled = false;
									cancelIcon.disabled = false;
									startBlinking();

								} catch (error) {
									console.error("Error accessing camera/microphone:", error);
									videoStartButton.disabled = false;
								}
							});
						}
						
					});


				pauseIcon.addEventListener('click', () => {
				    if (mediaRecorderVideo && mediaRecorderVideo.state === 'recording') {
				        mediaRecorderVideo.pause();
				        isPaused = true; // Set pause flag
				        pauseIcon.style.display = 'none';
				        resumeIcon.style.display = 'flex';
						enableIcon(resumeIcon);
				        recText.textContent = 'PAUSED'; // Change "REC" to "PAUSED"
				        recButton.style.backgroundColor = 'black'; // Change background color
				        blinkingLight.style.display = 'none'; // Hide blinking light
						pauseIcon.classList.remove('btn-down1');
						resumeIcon.classList.remove('btn-down1');
				        clearInterval(recordingInterval); // Pause the timer
				    }
				});



				resumeIcon.addEventListener('click', () => {
				    if (mediaRecorderVideo && mediaRecorderVideo.state === 'paused') {
				        mediaRecorderVideo.resume();
				        isPaused = false;
				        resumeIcon.style.display = 'none';
				        pauseIcon.style.display = 'flex';
						pauseIcon.classList.remove('btn-down1');
				        recText.textContent = 'REC'; // Restore "REC"
				        recButton.style.backgroundColor = 'black'; // Restore original color
				        blinkingLight.style.display = 'block'; // Show blinking light again
						resumeIcon.classList.remove('btn-down1');
//						pauseIcon.classList.add('abcd');
						recordingInterval = setInterval(timerLogic, 1000); // Restart the timer with common function
				        // Resume the timer from where it was stopped
				/*        recordingInterval = setInterval(() => {
				            seconds++; // Continue from the last recorded seconds
							const hours = Math.floor(seconds / 3600);
							    const minutes = Math.floor((seconds % 3600) / 60);
							    const displaySeconds = seconds % 60;

							    timerDisplay.textContent = `${hours < 10 ? '0' : ''}${hours}:` +
							                               `${minutes < 10 ? '0' : ''}${minutes}:` +
							                               `${displaySeconds < 10 ? '0' : ''}${displaySeconds}`;
				        }, 1000);
*/				    }
				});


				/*stopIcon.addEventListener('click', () => {
					videoStartButton.classList.remove('recording'); // Remove class when stopping
				    if (mediaRecorderVideo && mediaRecorderVideo.state !== 'inactive') {
				        mediaRecorderVideo.stop();
						stopRecordingTimer();
						
				    }

				    mediaRecorderVideo.onstop = () => {
				        if (videoChunks.length > 0) {
				            recordedVideoBlob = new Blob(videoChunks, { type: 'video/mp4' });
				            selectedFilesArr.push(recordedVideoBlob); // Ensure recorded video is saved
							//updateVideoStartButtonVisibility(); // ✅ Update button visibility
				            const recordedUrl = URL.createObjectURL(recordedVideoBlob);
				            videoPreview.srcObject = null;
							// 🛑 Stop autoplay before setting src
					        videoPreview.autoplay = false; 
					        videoPreview.removeAttribute("autoplay"); 
				            videoPreview.src = recordedUrl;
							videoPreview.controls = true;
							videoPreview.setAttribute('controlsList', 'nofullscreen nodownload noremoteplayback nofullscreen');
							videoPreview.disablePictureInPicture = true; // Disables Picture-in-Picture mode
				            videoPreview.load();
				           // videoPreview.play();
				        } else {
				            console.warn("No recorded data found.");
				        }

				        // UI Reset
						stopIcon.classList.remove('btn-down1');
						enableIcon(cancelIcon);
						resumeIcon.style.display = 'none';
						pauseIcon.style.display = 'inline-block';
				        videoStartButton.style.display = 'inline-block';
				        videoStartButton.disabled = false;
				        disableIcon(resumeIcon);
						disableIcon(pauseIcon);
						disableIcon(stopIcon);
				        stopIcon.disabled = true;
				        cancelIcon.disabled = false;
				        stopBlinking();
				        pausedOverlay.style.display = 'none';
						stopIcon.classList.add('abcd');
				    };
				});*/
				
				// Show modal when clicking on cancel icon
				   cancelIcon.addEventListener("click", () => {
				       cancelRecordingModal.style.display = "block"; // Show modal
				   });

				   // When clicking Yes -> Execute cancel logic
				   confirmCancel.addEventListener("click", () => {
				       cancelRecordingModal.style.display = "none"; // Hide modal
					   
				       // Cancel Logic
				       enableIcon(videoStartButton); // Enable button
				       videoStartButton.classList.remove("recording"); // Remove class when stopping

				       if (mediaRecorderVideo && mediaRecorderVideo.state !== "inactive") {
				           mediaRecorderVideo.stop();
				       }

				       videoChunks = [];
				       videoPreview.srcObject = null;
				       videoPreview.src = "";
				       videoPreview.controls = false;

				       if (stream) {
				           stream.getTracks().forEach(track => track.stop());
				       }

				       // UI Reset
				       videoStartButton.style.display = "flex";
				       videoStartButton.disabled = false;

				       disableIcon(cancelIcon);
				//       disableIcon(stopIcon);
				       stopBlinking();
				       pausedOverlay.style.display = "none";
					   cancelIcon.classList.remove('btn-down1');
					   cancelIcon.classList.add('abcd');
				   });

				   // When clicking No -> Just hide modal
				   closeModal.addEventListener("click", () => {
				       cancelRecordingModal.style.display = "none"; // Hide modal
				   });
		    }
});


function saveMedia(selectedFilesArr, mediaType,timestamp) {
    const formData = new FormData();
	$('#UploadingprogressDiv').css('display', 'block');
	for(var i=0; i<selectedFilesArr.length; i++){
		if(mediaType === 'audio'){
				formData.append('file', selectedFilesArr[i], `${mediaType}_recording.mp3`);
			}else if(mediaType === 'video'){
				formData.append('file', selectedFilesArr[i], `${mediaType}_recording.mp4`);
			}
		//formData.append("file", selectedFilesArr[i]);
	}  
	
		
 //   formData.append('file', mediaBlob, `${mediaType}_recording.webm`);

   // const now = new Date();
   // const timestamp = now.getTime();

    formData.append("answeringMode", mediaType);
    formData.append("candidateId", $('#ci', window.parent.document).val());
    formData.append("candidateCode", $('#cc', window.parent.document).val());
    formData.append("paperId", $('#pi', window.parent.document).val());
    formData.append("examEventId", $('#ei', window.parent.document).val());
    formData.append("examVenueCode", $('#vc', window.parent.document).val());
    formData.append("examVenueId", $('#vi', window.parent.document).val());
    formData.append("candidateExamID", $('#candidateExamID').val());
    formData.append("candidateExamItemID", $('#candidateExamItemID').val());
    formData.append("timestamp", timestamp);

    // Return a Promise to handle the AJAX response
    return new Promise((resolve, reject) => {
        $.ajax({
            type: 'POST',
            //url: 'http://localhost:8080/FileUploaderWeb/FileUploader/uploadLongAnswer',
			url: `${$('#evurl',window.parent.document).val()}FileUploader/uploadLongAnswer`,
			enctype: 'multipart/form-data',	  
            data: formData,
            processData: false,
            contentType: false,
			cache: false,
			timeout: 600000,  
            success: (response) => {
                console.log('Upload successful:', response);
                resolve(response); // Resolve the Promise with the response
            },
            error: (jqXHR, status, error) => {
				$('[id^=UploadingprogressDiv]').css('display', 'none');	
				showError($('#EW_FileUploadingFailed',window.parent.document).val());
                console.error('Upload failed:', error);
                reject(error); // Reject the Promise with the error
            },
        });
    });
}
