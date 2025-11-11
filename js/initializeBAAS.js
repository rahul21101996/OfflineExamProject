new BAAS(
{ cameraCompulsory : JSON.parse($('#cameraCompulsory').val()), 
  captureCameraImage : JSON.parse($('#captureCameraImage').val()), 
  captureScreenShot : JSON.parse($('#captureScreenShot').val()),
  cameraImageCaptureInterval : Number($('#cameraImageCaptureInterval').val()),
  screenShotCaptureInterval : Number($('#screenShotCaptureInterval').val()),
  isIDCardRequired : JSON.parse($('#isIDCardRequired').val()),
  //deviceId : "",
  isVoiceRecordingEnabled : JSON.parse($('#isVoiceRecordingEnabled').val()),
  audioRecordingTimeInterval : Number($('#audioRecordingTimeInterval').val()),
  evidencePackageType : Number($('#evidencePackageType').val()), //evidence pkg type should be 1.
  serverDateTime : new Date() ,
  ssRes : Number($('#ssresolution').val()), 
  shouldDisplayLivecam : true, //Live cam should be display or not while giving exam
  //partnerId and at least one refkey are compulsory.
  partnerLicenseKey : "0123456789",
  partnerId : 0,
  
  // Alert messages has to be updated as per requirement.
  baasmsglist : new Map([
    ['screenSharing', "Screen sharing is Mandatory. You cannot start the exam without screen sharing. Please allow screen sharing and start the exam"],
    ['evidenceURL', "Evidence URL cannot be blank"],
    ['webCamMust','Web camera is Mandatory. You cannot start the exam without a web camera'],
    ['webCamReconnect','It looks like the web camera is disconnected from the system; if so, please reconnect the camera and start the exam again.'],
    ['browserAllowToCamera','Please allow the browser to use the web camera'],
    ['webCamDisconnectedDuetoHalted','It looks like the web camera is disconnected from the system, due to which exam is halted. Close the browser, check the web camera is working and start the exam again.'],
    ['internalBrowserError','Internal Browser Error: Application is facing some issue in evidence capturing due to which exam is halted.'],
    ['screenSharingStop','It looks like the screen sharing has stopped. If so, please start the exam again and allow screen sharing.'],
    ['noFaceDetected','No face detected'],
    ['allowScreenSharing','Allow screen sharing?'],
    ['microphoneCompulsory','Microphone is Compulsory. You cannot start exam without microphone. Please start the exam again and allow microphone.'],
    ['evidenceInstruction','Dear examinee, During this exam we will collect screenshots and images from web camera and upload those files to our server. We may use these images for proctoring/evaluation purpose. We will not share/publish these images with any third party for any purpose other than proctoring/evaluation.'],
    ['instructionDesclaim','As explained above, I understand and agree to capture screenshot and images from the selected camera during this exam and upload these images to server. I hereby give my consent to use these images for proctoring/evaluation purpose.'],
    ['instructionSelCam','To proceed please select appropriate camera and position yourself to make sure you are visible.'],
    ['instructionConfirmlan','Please confirm that you have read and agreed to the exam rules and instructions.'],
    ['SelCameraAndPosition','Please select the camera and position yourself'],
    ['NoFaceWarningMsg','No face detected in the live streaming. Kindly adjust the camera and continue the test.'],
    ['MultiFaceWarningMsg','Multiple faces detected in the live streaming. Kindly adjust the camera and continue the test.'],
    ['holdId','Hold your ID card in front of the Camera Steadily'],
    ['staticImageShows','It seems selected webcam shows static image. This may be due to a malfunction or third-party application (virtual camera/antivirus) that "mutes/blocks" the video stream. You cannot proceed to give exam. <br><br> Please check following things: <li>Check if you have selected correct camera.</li><li>Check if camera is working properly.</li><li>Check if antivirus/camera application is not blocking the use of web camera.'],
    ['examEnvironment','Please wait, while we initialize the exam environment'],
    ['awayFromExam','Dear User, you were away from the exam system. It could be because the exam window was minimized / your device was locked.\nYou will be logged out of the system now, please re-login to continue.'],
    ['imgCapturedSuccessfully','Image captured successfully'],
	['imgUploadFailedErrorMsg','Upload stopped for more than 2 minutes. Please check your device.']
    
  ]),
  
  
  baasRediUrls : {
    userAwayFromExamScreen: "../login/logout",  // this redirect url used for OES only.
    throwOutSinceScreenNotShared: "../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party. Used: If we denied to share screen then page will be redirect to mention url.
    requiredEvurl: "../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party Used: If evidence uploader url found null then page will be redirect to mention url
    requiredCameraCompulsory : "../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party Used: If camera not connected to system.
    onStreamEjected:"../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party Used: While giving exam camera will off by any reason.
    onCamError:"../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party
    onSBEvidenceError:"../candidateModule/homepage?changeLocale", // this redirect url used for both OES and Third Party 
    isVirtualCam:"../login/logout", //this redirect url used for both OES and Third Party
    onScreenSharingStreamEjected:"../candidateModule/homepage?changeLocale", //this redirect url used for both OES and Third Party Used: If we stop screen sharing while giving exam then page will be redirect to mention url.
    screenSharingStop:"../candidateModule/homepage?changeLocale", //this redirect url used for both OES and Third Party Used: Without screen sharing trying to check the disclaimer and press the proceed btn then page will be redirect to mention url.
    throwOutSinceMicrophonePermsNotGiven:"../candidateModule/homepage?changeLocale" ,
	throwOutSinceImgUploadFailed: "../candidateModule/homepage?changeLocale"
   },
   
   //Change css classes names as per requirement and defined class style in HTML page
  msgbtncls : {
    RED: "btn btn-sm btn-danger",
    GREEN: "btn btn-sm btn-success",
    BLUE: "btn btn-sm btn-main"
   },

	// Change button text as per requirement
  msgBtnTxt : {
    OK: "OK", 
    CANCEL: "Cancel",
    BACK: "Back",
    YES:"Yes",
    NO:"No"
  },
  
  //Change Id's names as per requirement.
  baasIds : {
    camPageID: '#camPage', 
    examPageID: '#examPage',
    questionContainerID: '#QuestionContainer',
    frmLinkID: '#frmLink',
    takeCE: '#takeCE',
    cbCam: '#cbCam',
    camPrcd: '#camPrcd',
    baasModelMessage: '#baasModelMessage',
    baasModelBtn1: '#baasModelBtn1',
    baasModelBtn2: '#baasModelBtn2',
    baasModel: '#baasModel',
    baasBackground:'#baasBackground',
    preSec: '#preSec',
    takeID: '#takeID',
    upldArea: '#upldArea',
    upldAreaScreenShot: '#upldAreaScreenShot',
    cmsg: '#cmsg',
    faceMaskOverlay: '#faceMaskOverlay',
    imsg: '#imsg',
    CamDis1: '#CamDis1',
    instructionDesclaim: '#instructionDesclaim',
    CamDis2: '#CamDis2'
  }
  
  
}
);
