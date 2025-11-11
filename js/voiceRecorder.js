 // Top-level variable keeps track of whether we are recording or not.
    let recording = false;
 $(document).ready(function()
 {
    var isMicrophoneAvailale = false;
	if(BAAS.getCaptureCameraImage()){
			initMicrophoneListener();
		}
		  
      const recordAudio = () =>
        new Promise(async resolve => {
		try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          
          
          const mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'audio/webm', 
            audioBitsPerSecond: 32000
          });
          
          let audioChunks = [];

          mediaRecorder.addEventListener('dataavailable', event => {
            audioChunks.push(event.data);
          });

          const start = () => {
            audioChunks = [];
            mediaRecorder.start();
          };

          const stop = () =>
            new Promise(resolve => {
              mediaRecorder.addEventListener('stop', () => {

            	const audio = new Audio();
                   
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm; codecs=opus' });
              
                var formData = new FormData();        
                formData.append("audio", audioBlob);
                formData.append("candidateUserId", $('#ci').val());
                formData.append("candidateCode", $('#cc').val());
                formData.append("paperId", $('#pi').val());
                formData.append("examEventId", $('#ei').val());
                formData.append("examVenueCode", $('#vc').val());
                formData.append("examVenueId", $('#vi').val());
                formData.append("isVoiceRecordingEnabled", $('#isVoiceRecordingEnabled').val());
                formData.append("pti", $('#partnerId').val()); 

    			$.ajax({
    	              type: "POST",
    	              enctype: 'multipart/form-data',
    	              url: `${$('#evurl').val()}FileUploader/uploadEvidencesAudioRec`,
    	              data: formData,
    	              processData: false,
    	              contentType: false,
    	              cache: false,
    	              timeout: 600000,
    	              success: function (data) {
    	                  console.log("SUCCESS : ", data);
    	              },
    	              error: function (e) {
    	                  console.log("ERROR : ", e);
    	              }
    	          });
    	          // Clear the `chunks` buffer so that you can record again.
    	          chunks = [];
    	          resolve({ audioBlob});
    	          
              });

              mediaRecorder.stop();
            });

          resolve({ start, stop });
		 } catch(err) {
        	 throwOutSinceMicrophonePermsNotGiven();
          }
        });

      var recorder;
      var audio;

	 if($('#isVoiceRecordingEnabled').val() == 'true') {	
		
		// Firefox 1.0+
		var isFirefox = typeof InstallTrigger !== 'undefined';
		
		if(isFirefox) {
		isMicrophoneAvailale = true;
			navigator.mediaDevices.getUserMedia({audio: true}).then( ( stream ) => {
	           // microphone available
	           // Start Recording on load
			  (async() => {
				  //if($('#isVoiceRecordingEnabled').val() == 'true') {
			      recorder = await recordAudio();
			      recorder.start();
			      recording = true;
				//}	  
			  })();
	      },
	      e => {
	           // microphone not available
			   throwOutSinceMicrophonePermsNotGiven();
	      } );
		} else {
			isMicrophoneAvailale = true;
			 // Start Recording on load
			  (async() => {
				  //if($('#isVoiceRecordingEnabled').val() == 'true') {
			      recorder = await recordAudio();
			      recorder.start();
			      recording = true;
				//}	  
			  })();
		}
	}
	
	  const myTimeout = setInterval(async () => {
		  if($('#isVoiceRecordingEnabled').val() == 'true') {
		  if (recording) {
        	 recorder.stop();
        	 recording = false;
    	  }
    	  
    	  // Check while attending exam If user deny Microphone
    	 /* navigator.mediaDevices.enumerateDevices().then(devices => 
		  	devices.forEach(device => {

			if(!device.label.includes("Microphone")) {
		  		throwOutSinceMicrophonePermsNotGiven();
			}	
			
		  }));*/
		  
		  recorder = await recordAudio();
          recorder.start();
          recording = true;
		  }
    	}, $('#audioRecordingTimeInterval').val());
  

		// On Browser Closed Upload chunks
    	//$(window).on('unload',async() => {
    	//	if($('#isVoiceRecordingEnabled').val() == 'true' && isMicrophoneAvailale) {
    	//	audio = await recorder.stop();
    	//	}
		//});
		
		// For Firefox Close Event
		//window.onbeforeunload = async (e) => {
		//	e = e || window.event;
		//	audio = await recorder.stop();
		//};
  });
  
  function initMicrophoneListener() {
       // ✅ Helper: Request mic permission + check if any mic is available
       async function isMicAvailable() {
           try {
               // Must request permission FIRST to get device labels in Firefox
               const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

               // Now enumerate devices (with labels)
               const devices = await navigator.mediaDevices.enumerateDevices();
               const hasMic = devices.some(device =>
                   device.kind === 'audioinput' && device.label.trim() !== ""
               );

               // Stop the stream after checking
               stream.getTracks().forEach(track => track.stop());

               return hasMic;
           } catch (err) {
               console.error("Mic check failed: ", err);
               return false;
           }
       }

       // ✅ Run mic check BEFORE starting the exam
       isMicAvailable().then(available => {
           if (!available) {
               throwOutSinceMicrophonePermsNotGiven(); // 🔴 Your existing handler
           }
       });

       // ✅ Listen for mic disconnection DURING the exam
       navigator.mediaDevices.ondevicechange = async () => {
           const micStillConnected = await isMicAvailable();
           if (!micStillConnected) {
               console.warn("Microphone was disconnected!");
               throwOutSinceMicrophonePermsNotGiven(); // 🔴 Your existing handler
           }
       };
   }

  
 function throwOutSinceMicrophonePermsNotGiven()
{
	if(BAAS.getPartnerId()===0){pauseTimer();$('div.questions-area, div.palette').hide();};
		
	baasmsgs = {
			  [msgprop.text] : $('#microphoneCompulsory').val(),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			
	triggerMsgLoader('on',baasmsgs, function () {    	
		triggerMsgLoader('off');
		window.location.href = '../candidateModule/homepage?changeLocale';
    });

}