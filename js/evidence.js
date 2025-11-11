let isScreenSharingOn=false;
let screenshotInterval;
var dataURL='';
let model=null; 
//let csRes = 0;
//let ssRes = 100;
let isPopupOn = 10;
let uploadedCCI=false;		
let uploadedCSI=false;		
let ccsInterval;		
let cssInterval;		
let pBtnInterval;		
let pbe=false;
let video = null;
let modelCoco=null;
let children = [];
let csidcInterval;
let retakeIdc=false;
let uploadedCID=false;
let w1=300;	
let h1=300;
let l1=0;	
let t1=0;	
let isCamConnected=false;
let showMultiFaceNoFacePopupFlag=true;
let camSReady=false;
let screenSReady=false;
let regInterval;
let maxExecC;
let maxExecS;
var evCount=0;
let loaderShownForSSCandidate = false;
const TIME_DIFF_THRESHOLD_MINUTES = 2; // Configurable threshold
let uploadMissCount = 0;


class BAAS {
  static #cameraCompulsory = false;
  static #captureCameraImage = false;
  static #captureScreenShot = false;
  static #cameraImageCaptureInterval = 10;
  static #screenShotCaptureInterval = 10;
  static #audioRequired = false;
  static #isIDCardRequired = false;
  static #evurl = $('#evurl').val();
  static #deviceId = "";
  static #isVoiceRecordingEnabled = false;
  static #audioRecordingTimeInterval = 30000;
  static #evidencePackageType = 1;
  static #serverDateTime = 'Sat Jan 27 18:01:17 IST 2024';
  static #ssRes = 100;
  static #shouldDisplayLivecam = false;
  static #partnerLicenseKey = "0123456789";
  static #partnerId = 6;
  static #refKey1 = "1";
  static #refKey2 = "5";
  static #refKey3 = "6";
  static #refKey4 = "10";
  static #refKey5 = "52";
  static #refKey6 = "11";
  static #refKey7 = "";
  static #refKey8 = "";
  static #refKey9 = "";
  static #refKey10 = "";
 
   setCameraCompulsory(value) {
    BAAS.#cameraCompulsory = value;
  }

  setCaptureCameraImage(value) {
    BAAS.#captureCameraImage = value;
  }

  setCaptureScreenShot(value) {
    BAAS.#captureScreenShot = value;
  }

  setCameraImageCaptureInterval(value) {
    BAAS.#cameraImageCaptureInterval = value;
  }

   setScreenShotCaptureInterval(value) {
    BAAS.#screenShotCaptureInterval = value;
  }

   setAudioRequired(value) {
    BAAS.#audioRequired = value;
  }

   setIsIDCardRequired(value) {
    BAAS.#isIDCardRequired = value;
  }

   setDeviceId(value) {
    BAAS.#deviceId = value;
  }

   setIsVoiceRecordingEnabled(value) {
    BAAS.#isVoiceRecordingEnabled = value;
  }

   setAudioRecordingTimeInterval(value) {
    BAAS.#audioRecordingTimeInterval = value;
  }

   setEvidencePackageType(value) {
    BAAS.#evidencePackageType = value;
  }

   setServerDateTime(value) {
    BAAS.#serverDateTime = value;
  }
  
   setSsRes(value) {
    BAAS.#ssRes = value;
  }
  
   setShouldDisplayLivecam(value) {
    BAAS.#shouldDisplayLivecam = value;
  }

  setEvurl(value) {
    BAAS.#evurl = value;
  }
  
  setPartnerLicenseKey(value) {
    BAAS.#partnerLicenseKey = value;
  }
  
   setPartnerId(value) {
    BAAS.#partnerId = value;
  }

   setRefKey1(value) {
    BAAS.#refKey1 = value;
  }

   setRefKey2(value) {
    BAAS.#refKey2 = value;
  }

   setRefKey3(value) {
    BAAS.#refKey3 = value;
  }

   setRefKey4(value) {
    BAAS.#refKey4 = value;
  }

   setRefKey5(value) {
    BAAS.#refKey5 = value;
  }

   setRefKey6(value) {
    BAAS.#refKey6 = value;
  }

   setRefKey7(value) {
    BAAS.#refKey7 = value;
  }

   setRefKey8(value) {
    BAAS.#refKey8 = value;
  }

   setRefKey9(value) {
    BAAS.#refKey9 = value;
  }

   setRefKey10(value) {
    BAAS.#refKey10 = value;
  }
  
  static getCameraCompulsory() {
    return BAAS.#cameraCompulsory;
  }

  static getCaptureCameraImage() {
    return BAAS.#captureCameraImage;
  }

  static getCaptureScreenShot() {
    return BAAS.#captureScreenShot;
  }

  static getCameraImageCaptureInterval() {
    return BAAS.#cameraImageCaptureInterval;
  }

  static getScreenShotCaptureInterval() {
    return BAAS.#screenShotCaptureInterval;
  }

  static getAudioRequired() {
    return BAAS.#audioRequired;
  }

  static getIsIDCardRequired() {
    return BAAS.#isIDCardRequired;
  }

  static getEvurl() {
    return BAAS.#evurl;
  }

  static getDeviceId() {
    return BAAS.#deviceId;
  }

  static getIsVoiceRecordingEnabled() {
    return BAAS.#isVoiceRecordingEnabled;
  }

  static getAudioRecordingTimeInterval() {
    return BAAS.#audioRecordingTimeInterval;
  }

  static getEvidencePackageType() {
    return BAAS.#evidencePackageType;
  }

  static getServerDateTime() {
    return BAAS.#serverDateTime;
  }
  
  static getSsRes() {
    return BAAS.#ssRes;
  }
  
  static getShouldDisplayLivecam() {
    return BAAS.#shouldDisplayLivecam;
  }
  
  static getPartnerLicenseKey() {
    return BAAS.#partnerLicenseKey ;
  }

  static getPartnerId() {
    return BAAS.#partnerId;
  }

  static getRefKey1() {
    return BAAS.#refKey1;
  }

  static getRefKey2() {
    return BAAS.#refKey2;
  }

  static getRefKey3() {
    return BAAS.#refKey3;
  }

  static getRefKey4() {
    return BAAS.#refKey4;
  }

  static getRefKey5() {
    return BAAS.#refKey5;
  }

  static getRefKey6() {
    return BAAS.#refKey6;
  }

  static getRefKey7() {
    return BAAS.#refKey7;
  }

  static getRefKey8() {
    return BAAS.#refKey8;
  }

  static getRefKey9() {
    return BAAS.#refKey9;
  }

  static getRefKey10() {
    return BAAS.#refKey10;
  }
  
   
  static #msgbtncls = {
    RED: "baasred",
    GREEN: "baasgreen",
    BLUE: "baasblue"
  };

  static #msgBtnTxt = {
    OK: "OK",
    CANCEL: "Cancel",
    BACK: "Back",
    YES:"Yes",
    NO:"No"
  };

  static #baasmsglist = new Map([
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
    ['holdId','old your ID card in front of the Camera Steadily'],
    ['staticImageShows','It seems selected webcam shows static image. This may be due to a malfunction or third-party application (virtual camera/antivirus) that "mutes/blocks" the video stream. You cannot proceed to give exam. <br><br> Please check following things: <li>Check if you have selected correct camera.</li><li>Check if camera is working properly.</li><li>Check if antivirus/camera application is not blocking the use of web camera.'],
    ['examEnvironment','Please wait, while we initialize the exam environment'],
    ['awayFromExam','Dear User, you were away from the exam system. It could be because the exam window was minimized / your device was locked.\nYou will be logged out of the system now, please re-login to continue.'],
	['imgUploadFailedErrorMsg','Upload stopped for more than 2 minutes. Please check your device.']
    
  ]);
  
  	//Here, a lower value indicates higher priority, and a higher value indicates lower priority
    static #baasmsgPriority = new Map([
    ['screenSharing', 1],
    ['evidenceURL', 2],
    ['webCamMust',1],
    ['webCamReconnect',1],
    ['browserAllowToCamera',1],
    ['webCamDisconnectedDuetoHalted',1],
    ['internalBrowserError',2],
    ['screenSharingStop',3],
    ['noFaceDetected',5],
    ['allowScreenSharing',1],
    ['microphoneCompulsory',2],
    ['evidenceInstruction',3],
    ['instructionDesclaim',3],
    ['instructionSelCam',2],
    ['instructionConfirmlan',2],
    ['SelCameraAndPosition',1],
    ['NoFaceWarningMsg',4],
    ['MultiFaceWarningMsg',4],
    ['holdId',1],
    ['staticImageShows',1],
    ['examEnvironment',2],
    ['awayFromExam',2]
    
  ]);
  
  static #baasRediUrls = {
    userAwayFromExamScreen: "../login/logout",
    throwOutSinceScreenNotShared: "../candidateModule/homepage?changeLocale",
    requiredEvurl: "../candidateModule/homepage?changeLocale",
    requiredCameraCompulsory : "../candidateModule/homepage?changeLocale",
    onStreamEjected:"../candidateModule/homepage?changeLocale",
    onCamError:"../candidateModule/homepage?changeLocale",
    onSBEvidenceError:"../candidateModule/homepage?changeLocale",
    isVirtualCam:"../login/logout",
    onScreenSharingStreamEjected:"../candidateModule/homepage?changeLocale",
    screenSharingStop:"../candidateModule/homepage?changeLocale",
    throwOutSinceMicrophonePermsNotGiven:"../candidateModule/homepage?changeLocale",
	throwOutSinceImgUploadFailed: "../candidateModule/homepage?changeLocale"
   };

  static getMsgbtncls() {
    return { ...BAAS.#msgbtncls };
  }

  static getMsgBtnTxt() {
    return { ...BAAS.#msgBtnTxt };
  }

  static getBaasmsglist() {
    return new Map([...BAAS.#baasmsglist]);
  }
  
  static getBaasmsgPriority() {
    return new Map([...BAAS.#baasmsgPriority]);
  }
  static getBaasRediUrls() {
    return { ...BAAS.#baasRediUrls };
  }
  
  /*static setBaasMsg(key, value) {
    BAAS.#baasmsglist.set(key, value);
  }*/
  
   static #baasIds = {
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
    preSec: '#preSec',
    takeID: '#takeID',
    upldArea: '#upldArea',
    upldAreaScreenShot: '#upldAreaScreenShot',
    cmsg: '#cmsg',
    faceMaskOverlay: '#faceMaskOverlay',
    imsg: '#imsg'
    
    
    
  };
  
   /*#setBaasIds(idName, newValue) {
    if (BAAS.#baasIds.hasOwnProperty(idName)) {
      BAAS.#baasIds[idName] = newValue;
    } else {
      console.error(`Invalid ID name: ${idName}`);
    }
  }
*/
  setBaasIds(idName, newValue) {
    if (BAAS.#baasIds.hasOwnProperty(idName)) {
      BAAS.#baasIds[idName] = newValue;
    } else {
      console.error(`Invalid ID name: ${idName}`);
    }
  }
  
  static getBaasIds() {
    return { ...BAAS.#baasIds }; // Return a shallow copy to prevent direct modification
  }
  
 #expectedTypes = {
    cameraCompulsory: 'boolean',
    captureCameraImage: 'boolean',
    captureScreenShot: 'boolean',
    cameraImageCaptureInterval: 'number',
    screenShotCaptureInterval: 'number',
    audioRequired: 'boolean',
    isIDCardRequired: 'boolean',
    evurl: 'string',
    deviceId: 'string',
    isVoiceRecordingEnabled: 'boolean',
    audioRecordingTimeInterval: 'number',
    evidencePackageType: 'number',
    serverDateTime: 'object', // Assuming Date is an object
    ssRes: 'number',
    partnerId: 'number',
    refKey1: 'string',
    refKey2: 'string',
    refKey3: 'string',
    refKey4: 'string',
    refKey5: 'string',
    refKey6: 'string',
    refKey7: 'string',
    refKey8: 'string',
    refKey9: 'string',
    refKey10: 'string',
    msgbtncls: 'object',
    msgBtnTxt: 'object',
    baasmsglist: 'object',
    baasRediUrls: 'object',
    baasIds: 'object',
    shouldDisplayLivecam: 'boolean',
    partnerLicenseKey : 'string',
  };
    //constructor call
	constructor(options) {
	    this.updateDefaults(options);
	}

      updateDefaults(options) {
        if (options) {
            for (const key in options) {
              const expectedType = this.#expectedTypes[key];
              const isValidType = typeof options[key] === expectedType;
              	if (isValidType) {
					switch (key) {
			            case 'cameraCompulsory':
			              this.setCameraCompulsory(options[key]);
			              break;
			            case 'captureCameraImage':
			              this.setCaptureCameraImage(options[key]);
			              break;
			            case 'captureScreenShot':
			              this.setCaptureScreenShot(options[key]);
			              break;
			            case 'cameraImageCaptureInterval':
			              this.setCameraImageCaptureInterval(options[key]);
			              break;
			            case 'screenShotCaptureInterval':
			              this.setScreenShotCaptureInterval(options[key]);
			              break;
			            case 'audioRequired':
			              this.setAudioRequired(options[key]);
			              break;
			            case 'isIDCardRequired':
			              this.setIsIDCardRequired(options[key]);
			              break;
			            case 'deviceId':
			              this.setDeviceId(options[key]);
			              break;
			            case 'isVoiceRecordingEnabled':
			              this.setIsVoiceRecordingEnabled(options[key]);
			              break;
			            case 'audioRecordingTimeInterval':
			              this.setAudioRecordingTimeInterval(options[key]);
			              break;
			            case 'evidencePackageType':
			              this.setEvidencePackageType(options[key]);
			              break;
			            case 'serverDateTime':
			              this.setServerDateTime(options[key]);
			              break;
			            case 'ssRes':
			              this.setSsRes(options[key]);
			              break;
			            case 'shouldDisplayLivecam':
			              this.setShouldDisplayLivecam(options[key]);
			              break;
			            case 'partnerLicenseKey':
			              this.setPartnerLicenseKey(options[key]);
			              break;
			            case 'partnerId':
			              this.setPartnerId(options[key]);
			              this.setEvurl(this.setEvurlValue(options[key]));
			              break;
			            case 'refKey1':
			              this.setRefKey1(options[key]);
			              break;
			            case 'refKey2':
			              this.setRefKey2(options[key]);
			              break;
			            case 'refKey3':
			              this.setRefKey3(options[key]);
			              break;
			            case 'refKey4':
			              this.setRefKey4(options[key]);
			              break;
			            case 'refKey5':
			              this.setRefKey5(options[key]);
			              break;
			            case 'refKey6':
			              this.setRefKey6(options[key]);
			              break;
			            case 'refKey7':
			              this.setRefKey7(options[key]);
			              break;
			            case 'refKey8':
			              this.setRefKey8(options[key]);
			              break;
			            case 'refKey9':
			              this.setRefKey9(options[key]);
			              break;
			            case 'refKey10':
			              this.setRefKey10(options[key]);
			              break;
			            case 'baasmsglist':
			              this.updateBaasMsgList(options.baasmsglist);
			              break;
			            case 'msgbtncls':
			            case 'msgBtnTxt':
			            case 'baasRediUrls':
			            case 'baasIds':
			              this.updateBtnClsTxt(options);
			              break;			              
			            default:
			              console.error(`No action is defined for property: ${key}`);
			          }
                    } else {
                        console.error(`Invalid type for ${key}. Expected type: ${expectedType}`);
                    }
                }
        }
    }
    setEvurlValue(value) {
	let evurls = new Map([
        [0, $('#evurl').val()],
        [1, 'https://v112stg.examlive.org/FileUploaderWeb/'],
        [6, 'http://localhost:8080/FileUploaderWeb/'],
        
    ]);
    if (!evurls.has(value)) {
        console.error(`Invalid partnerId value: ${value}`);
        return '';
    }
    if (typeof value !== 'number') {
		console.error(`Invalid type for partnerId. Expected type: number`);
    	return '';
	}
    return evurls.get(value).endsWith('/') ? evurls.get(value) : `${evurls.get(value)}/`;
  }
  
    updateBaasMsgList(newValues) {
	// Check if newValues is a Map
    if (newValues instanceof Map) {
      // Copy existing entries
      const updatedMsgList = new Map([...BAAS.#baasmsglist]);

      // Iterate over entries in newValues
      newValues.forEach((value, key) => {
        // Update the value or add a new key-value pair
        updatedMsgList.set(key, value);
      });

      // Update BAAS.baasmsglist with the new Map
      BAAS.#baasmsglist = updatedMsgList;
    } else {
      console.error('Invalid input. Please provide a Map with key-value pairs.');
    }
  }
  
  updateBtnClsTxt(newValues) {
    if (newValues.msgbtncls) {
      BAAS.#msgbtncls = { ...BAAS.#msgbtncls, ...newValues.msgbtncls };
    }

    if (newValues.msgBtnTxt) {
      BAAS.#msgBtnTxt = { ...BAAS.#msgBtnTxt, ...newValues.msgBtnTxt };
    }
    
    if (newValues.baasRediUrls) {
      BAAS.#baasRediUrls = { ...BAAS.#baasRediUrls, ...newValues.baasRediUrls };
    }
    if (newValues.baasIds) {
      BAAS.#baasIds = { ...BAAS.#baasIds, ...newValues.baasIds };
    }
    
  }
  
  
} //class end

window.baasmsgs = {}; // model properties

const msgprop = {
 	  text: "maintxt",
	  b1txt: "btn1txt",
	  b2txt: "btn2txt",
	  b1c: "btn1color",
	  b2c: "btn2color"
};

const EvidenceTypes = {
	Camshot:'c',
	Screenshot:'s',
	CSWarningNoFace:'cswnf',
	SSWarningNoFace:'sswnf',
	CSWarningMultiFace:'cswmf',
	SSWarningMultiFace:'sswmf',
	SSItemSkip:'ssisk',
	SSItemSubmit:'ssisb',
	CSItemSkip:'csisk',
	CSItemSubmit:'csisb',
	SSSupervisor:'sss',
	CSSupervisor:'css',
	SSCandidate	:'ssc',
	CSCandidate	:'csc',
	AudioRec:'ar',
	CSWarningFocusOut:'cswfo',
	SSWarningFocusOut:'sswfo',
    CSIDCard:'csidc',  
	CSWarningProctor:'cswp',
	SSWarningProctor:'sswp',
	SSItemReset	:'ssirst',
	CSItemReset	:'csirst'
};

$(document).ready(function()
{
	setInterval(checkCameraConnection, BAAS.getCaptureCameraImage() ? parseInt(BAAS.getCameraImageCaptureInterval())*2000 : 60000);
	//BAAS.ssRes = 100;
	$(BAAS.getBaasIds().takeCE).on("click",function(e)		
		{		
			e.preventDefault();		
			if (!$(BAAS.getBaasIds().cbCam).is(':checked')) 		
			{	    
			    baasmsgs = {
				  [msgprop.text] : BAAS.getBaasmsglist().get("instructionConfirmlan"),
				  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				};
				triggerMsgLoader('on',baasmsgs,function () {    	
					triggerMsgLoader('off');
			    },undefined);
								
				return;		
			}		
			if( !BAAS.getCameraCompulsory() && (window.stream === undefined || !window.stream.active || document.getElementById('previewCam').paused))		
			{		
				new BAAS({captureCameraImage: false});	
			}		
					
			if(BAAS.getCaptureCameraImage() && (window.stream === undefined || !window.stream.active || document.getElementById('previewCam').paused))		
			{    
			     baasmsgs = {
				  [msgprop.text] : BAAS.getBaasmsglist().get("SelCameraAndPosition"),
				  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				};
				triggerMsgLoader('on',baasmsgs,function () {    	
					triggerMsgLoader('off');
			    },undefined);
			    
				return;		
			}		
			if( !pbe && BAAS.getCaptureCameraImage()){	
				// ✅ Show the loader before upload starts
				$('#loaderOverlay').show();
				onPreviewLiveStreamStarted();	
			}	
			/*if(!pbe && BAAS.getCaptureScreenShot()){	
				onPreviewScreenSharingStarted();	
			}	*/
			if(!pbe && (BAAS.getCaptureCameraImage() || BAAS.getCaptureScreenShot())){	
				pBtnInterval=setInterval(proceedBtnEnable, 100);		
			}	
		});
		
	
		
	$(BAAS.getBaasIds().camPrcd).on("click",function(e) {
		e.preventDefault();
		if(isCamConnected && !pbe){	
			return;	
		}
		
		if (!$(BAAS.getBaasIds().cbCam).is(':checked')) 
		{			
			 baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("instructionConfirmlan"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
		    },undefined);
					
			return;
		}
		if(!BAAS.getCameraCompulsory() && (window.stream === undefined || !window.stream.active || document.getElementById('previewCam').paused))
		{
			new BAAS({captureCameraImage: false});	
			$(BAAS.getBaasIds().camPageID).hide();
			$(BAAS.getBaasIds().examPageID).show();
			
			if(BAAS.getPartnerId()===0){
				adjustHeight();
				$(BAAS.getBaasIds().questionContainerID).prop("src","").prop("src", $(BAAS.getBaasIds().frmLinkID).val());
			}
			return;
		}
		if(window.stream === undefined || !window.stream.active || document.getElementById('previewCam').paused)
		{
			baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("SelCameraAndPosition"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
		    },undefined);
			
			return;
		}
		if(pbe && BAAS.getCaptureScreenShot()){	
			onPreviewScreenSharingStarted();	
		}	
				
		$(BAAS.getBaasIds().camPageID).hide();
		$(BAAS.getBaasIds().examPageID).show();
		document.querySelector('video#livecam').srcObject = window.stream;
		videoElement = document.querySelector('video#livecam');	
		if(BAAS.getPartnerId()===0){
			adjustHeight();
			$(BAAS.getBaasIds().questionContainerID).prop("src","").prop("src", $(BAAS.getBaasIds().frmLinkID).val());
		}
	});
	
});// ready closed



function proceedBtnEnable() {
$('#vCount').text(0);	// reseting span value and counter on proceed buttton  to 0 to ensure violation count start only when exam is actaully starts
evCount=0;
$('.cap-ic-area').hide();		
	if(!pbe && BAAS.getCaptureScreenShot() && BAAS.getCaptureCameraImage() && uploadedCCI && ((BAAS.getIsIDCardRequired() && BAAS.getPartnerId()===0) ? uploadedCID : true)){		
		$(BAAS.getBaasIds().camPrcd).attr('disabled', false);		
		pbe=true;		
		clearInterval(pBtnInterval);		
		clearInterval(ccsInterval);		
		clearInterval(cssInterval);		
	} else if(!pbe && !BAAS.getCaptureScreenShot() && BAAS.getCaptureCameraImage() && uploadedCCI && ((BAAS.getIsIDCardRequired() && BAAS.getPartnerId()===0) ? uploadedCID : true)){		
		$(BAAS.getBaasIds().camPrcd).attr('disabled', false);		
		pbe=true;		
		clearInterval(pBtnInterval);		
		clearInterval(ccsInterval);			
	}else if(!pbe && BAAS.getCaptureScreenShot() && !BAAS.getCaptureCameraImage() && uploadedCSI){		
		$(BAAS.getBaasIds().camPrcd).attr('disabled', false);		
		pbe=true;		
		clearInterval(pBtnInterval);			
		clearInterval(cssInterval);		
	}
		
	if(pbe){	
		$(BAAS.getBaasIds().takeCE).attr('disabled', true);	
	}	
}

$(window).on('beforeunload', function ()
{
//    if($('#captureScreenShot').val() == 'true' && navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined")
//	{
//		js.stopEvidenceCapture();
//	}
	if(BAAS.getCaptureScreenShot())
	{		
		clearInterval(screenshotInterval);		
	}
});

$(window).on("blur",function()
{
	if(navigator.userAgent.search('MOSB') < 0 && typeof js == "undefined")
	{
		setTimeout(function()
		{ 
			if (document.activeElement.tagName != 'IFRAME' && document.activeElement.tagName != 'BODY' && !document.hasFocus()) 
		    {	
		    	if(BAAS.getCaptureScreenShot() && document.activeElement.tagName != 'INPUT')
		    	{
			    	//userAwayFromExamScreen(document.activeElement.tagName);
				}
				else if( !BAAS.getCaptureScreenShot())
				{
					//userAwayFromExamScreen(document.activeElement.tagName);
				}
		    }
		 }, 2000);
	}
});

function IframeBlur()
{
	if(navigator.userAgent.search('MOSB') < 0 && typeof js == "undefined" && document.activeElement.tagName != 'BODY' && !document.hasFocus())
	{
		if(BAAS.getCaptureScreenShot() && document.activeElement.tagName != 'INPUT')
		{
			//userAwayFromExamScreen(document.activeElement.tagName);
		}
		else if( !BAAS.getCaptureScreenShot())
		{
			//userAwayFromExamScreen(document.activeElement.tagName);
		}
	}
}
function showViolatioinCount(){
evCount++;
	$('#vCount').text(evCount);	
	if(evCount > 0 && $('#isViolationCountEnable').val()=='true')
	{
		$('.cap-ic-area').show();
	}

}
function userAwayFromExamScreen(activeElementTagName)
{
	console.log(activeElementTagName);
	showViolatioinCount();
	if(BAAS.getPartnerId()===0 && $(BAAS.getBaasIds().examPageID).is(':visible') && $('#evidencePackageType').val() > '0' && evCount > $('#violationCount').val()) 
	{
		triggerMsgLoader('off');
		setTimeout(function()
		{
			pauseTimer();
			$('div.questions-area, div.palette').hide();
	    	 baasmsgs = {
				  [msgprop.text] : BAAS.getBaasmsglist().get("awayFromExam"),
				  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				};
				triggerMsgLoader('on',baasmsgs,function () {    	
					triggerMsgLoader('off');
					setTimeout(function()
					{
						window.location.href = BAAS.getBaasRediUrls().userAwayFromExamScreen;
					}, 2000);
			    },undefined);
		}, 300);
		
		setTimeout(function()
		{ 
			processImage(EvidenceTypes.CSWarningFocusOut,0,null,null,null);
		   	processImage(EvidenceTypes.SSWarningFocusOut,0,null,null,null);
		   	ImgUploadScreenShot();
		   	ImgUpload();
		}, 600);
	}
}

function msgtest(){
	// Example1
	/*baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("internalBrowserError"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b2txt] : BAAS.getMsgBtnTxt().CANCEL,
	  [msgprop.b1c] : BAAS.getMsgbtncls().GREEN,
	  [msgprop.b2c] : BAAS.getMsgbtncls().RED
	};
	
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		window.location.href = 'https://www.mkcl.org/';
    },function () {    	
		triggerMsgLoader('off');
		window.location.href = 'https://www.indiabix.com/';
    });
	*/
	
	//Example2 
	baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("screenSharing"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
	};
	
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		//window.location.href = 'https://www.mkcl.org/';
    },undefined);
}


function triggerMsgLoader(action, baasmsgs ,btn1Click, btn2Click) {
    switch (action.toLowerCase()) {
        case 'on':
        	if (baasmsgs && typeof baasmsgs === 'object') {
	            // Set up your custom modal content
	            Object.keys(baasmsgs).forEach(key => {
				  switch (key) {
	       			 case msgprop.text : $(BAAS.getBaasIds().baasModelMessage).html(baasmsgs[key]);  break;
	       			 case msgprop.b1txt : $(BAAS.getBaasIds().baasModelBtn1).text(baasmsgs[key]);  break;
	       			 case msgprop.b2txt : $(BAAS.getBaasIds().baasModelBtn2).text(baasmsgs[key]);  break;
	       			 case msgprop.b1c : $(BAAS.getBaasIds().baasModelBtn1).attr('class',baasmsgs[key]);  break;
	       			 case msgprop.b2c : $(BAAS.getBaasIds().baasModelBtn2).attr('class',baasmsgs[key]);  break;
	         	 	 default: console.error('No action is defined for message modal.');
				  }			  
				});
			} else {
			  console.error(typeof baasmsgs+' Error: baasmsgs is undefined or null.');
			}
			
            // Enable or disable buttons based on provided functions
            if (btn1Click) {
                $(BAAS.getBaasIds().baasModelBtn1).show();
                $(BAAS.getBaasIds().baasModelBtn1).off('click').on('click', function () {
                    btn1Click();
                });
            }

            if (btn2Click) {
                $(BAAS.getBaasIds().baasModelBtn2).show();
                $(BAAS.getBaasIds().baasModelBtn2).off('click').on('click', function () {
                    btn2Click();
                });
            }
            $(BAAS.getBaasIds().baasModel).show();
            $(BAAS.getBaasIds().baasBackground).show();
            break;

        case 'off':
            // Reset custom modal content and buttons
           	baasmsgs = {};

            // Reset your custom modal's content and buttons
            $(BAAS.getBaasIds().baasModelMessage).html('');
            $(BAAS.getBaasIds().baasModelBtn1).text('');
            $(BAAS.getBaasIds().baasModelBtn2).text('');
            $(BAAS.getBaasIds().baasModelBtn1).hide();
            $(BAAS.getBaasIds().baasModelBtn2).hide();
            $(BAAS.getBaasIds().baasModelBtn1).removeAttr('class');
            $(BAAS.getBaasIds().baasModelBtn2).removeAttr('class');
            $(BAAS.getBaasIds().baasModel).hide(); 
            $(BAAS.getBaasIds().baasBackground).hide(); 
     		isPopupOn = 10;  
            break;

        default:
            console.error('No action is defined for message modal.');
    }
}

function throwOutSinceScreenNotShared()
{

	isScreenSharingOn = false;
	triggerMsgLoader('off',undefined,undefined, undefined);	
	isPopupOn = 10;
	$('div.questions-area, div.palette').hide();
	    
     baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("screenSharing"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
	};
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		window.location.href = BAAS.getBaasRediUrls().throwOutSinceScreenNotShared;
    },undefined);

}
 
async function checkConfig()
{
	baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("examEnvironment"),
	};
	triggerMsgLoader('on',baasmsgs,undefined,undefined);
   	
	if(BAAS.getEvidencePackageType() > 0)
	{
		$(BAAS.getBaasIds().CamDis1).html(BAAS.getBaasmsglist().get('evidenceInstruction'));
		$(BAAS.getBaasIds().instructionDesclaim).html(BAAS.getBaasmsglist().get('instructionDesclaim'));
		$(BAAS.getBaasIds().CamDis2).html(BAAS.getBaasmsglist().get('instructionSelCam'));
		
		$(BAAS.getBaasIds().camPrcd).attr('disabled', true);
		$(BAAS.getBaasIds().camPageID).show();
		onCamAndScreenStream('none');		
		if(BAAS.getEvurl() == '')
		{
			triggerMsgLoader('off',undefined,undefined, undefined);
		    baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("evidenceURL"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
				window.location.href = BAAS.getBaasRediUrls().requiredEvurl;
		    },undefined);
		    
			return;
		}
		
		if(BAAS.getCaptureScreenShot())
		{
	    	$(BAAS.getBaasIds().camPrcd).attr('disabled', true);
	    	var screenSharingOnWithRequiredSource = false;
	    	screenSharingOnWithRequiredSource = await checkScreenSharingOnWithRequiredSource();    	
	        if(screenSharingOnWithRequiredSource == false){
	        	if(navigator.userAgent.search('MOSB') >= 0){
	        		var result = false;		
	        		await startScreenCapture();
	        		result = await checkScreenSharingOnWithRequiredSource();	        		
	        		if(result==true){
	        			//closing the initalize exam environment popup on successful screen sharing
	                	if(BAAS.getCaptureCameraImage()){	                	
	                		triggerMsgLoader('off',undefined,undefined, undefined);	
	                	}
	        			isScreenSharingOn = true;
	        			if(typeof onScreenSharingStreamEjected === "function")
	        			{
	        				videoScreenElem.srcObject.getVideoTracks()[0].addEventListener('ended', onScreenSharingStreamEjected);
	        			}
	        		}
	        		else if(result==false){
	        			throwOutSinceScreenNotShared();
	        		}
	        	}
	        	else{
	        		triggerMsgLoader('off',undefined,undefined, undefined);
	        		if ((navigator.userAgent.toLowerCase().includes("windows") || navigator.userAgent.toLowerCase().includes("macintosh")) ){
	        		//$('#msgModalScreenShare').modal('show'); 
	        		baasmsgs = {
					  [msgprop.text] : BAAS.getBaasmsglist().get("allowScreenSharing"),
					  [msgprop.b1txt] : BAAS.getMsgBtnTxt().YES,
					  [msgprop.b1c] : BAAS.getMsgbtncls().GREEN,
					  [msgprop.b2txt] : BAAS.getMsgBtnTxt().NO,
					  [msgprop.b2c] : BAAS.getMsgbtncls().RED,
					};
					triggerMsgLoader('on',baasmsgs,function () {    	
						//triggerMsgLoader('off');
						acceptScreenSharing();
				//		$([msgprop.b1txt]).attr('disabled', true);
				    },function () {    	
						//triggerMsgLoader('off');
						denyScreenSharing();
				    });
	        		
	        		isPopupOn = BAAS.getBaasmsgPriority().get("allowScreenSharing");
	        		}else{
	        		isScreenSharingOn=true; 
	        		uploadedCSI=true;  // need to check code correct
	        		}           	            	
	        	}
		
	        }
	        else {
	        	//closing the initalize exam environment popup on successful screen sharing
	        	if(BAAS.getCaptureCameraImage()){
	        		triggerMsgLoader('off',undefined,undefined, undefined);	
	        	}        	
	        	isScreenSharingOn = true;
	        }
		}
	
		if(BAAS.getCaptureCameraImage())
		{				
			initFaceAPI();
			videoElement = document.querySelector('video#previewCam');	
			isWebcamConnected(function(hasWebcam)
			{					
				//triggerMsgLoader('off',undefined,undefined, undefined);	
				if(hasWebcam)
				{
					startCam(undefined);
					isCamConnected=true;
					//add condition if id capture if optionl
					if(BAAS.getIsIDCardRequired())
					{
						initCocoAPI();
					}
				}				
				else if(BAAS.getCameraCompulsory())
				{
					if(BAAS.getPartnerId()===0){pauseTimer();};
					$('div.questions-area, div.palette').hide();
							    
				     baasmsgs = {
					  [msgprop.text] : BAAS.getBaasmsglist().get("webCamMust"),
					  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
					  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
					};
					isPopupOn = BAAS.getBaasmsgPriority().get("webCamMust");
					triggerMsgLoader('on',baasmsgs,function () {    	
						triggerMsgLoader('off');
						window.location.href = BAAS.getBaasRediUrls().requiredCameraCompulsory;
				    },undefined);
				}
				else
				{
					triggerMsgLoader('off',undefined,undefined, undefined);
					$(BAAS.getBaasIds().camPrcd).attr('disabled', false);
					$(BAAS.getBaasIds().preSec).hide();
					$(BAAS.getBaasIds().takeCE).hide();
					$(BAAS.getBaasIds().takeID).hide();
				}
			}, undefined);
					
		}
		
//		if($('#captureScreenShot').val() == 'true' && navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined")
//		{
//			js.startEvidenceCapture();
//			triggerMsgLoader('off',undefined, undefined);
//			$("#examPage").show();
//			adjustHeight();
//			$('#QuestionContainer').prop("src","").prop("src", $('#frmLink').val());
//		}	
	}
	else
	{
		triggerMsgLoader('off',undefined,undefined, undefined);
		$(BAAS.getBaasIds().examPageID).show();	
		if(BAAS.getPartnerId()===0){adjustHeight();};		
		//$(BAAS.getBaasIds().questionContainerID).prop("src","").prop("src", $(BAAS.getBaasIds().frmLinkID).val());	
		
			const pollStore = setInterval(() => {
		  if (window.parent && window.parent.store) {
			clearInterval(pollStore);

			//const activeSectionID = $('a[id^=secNM][data-active=1]', window.parent.document).data('id');
			updatePaletteLinksForAllSections();
			const activeSectionID = getLastVisitedSectionID();

			// UI Section Switch for Correct Visual and Logical State:
			$('a[id^=secNM]').attr('data-active', '0').removeClass('active');
			$('a[id^=secNM][data-id="' + activeSectionID + '"]').attr('data-active', '1').addClass('active');
			$('a[id^=lnk]').hide();
			$('a[id^=lnk][data-section="' + activeSectionID + '"]').show();
			$('[id^=secNM]').trigger('ChangeActiveSection', [activeSectionID, 'y']);
				

			// 🟢 Load first navigable question of this section
			const firstQID = getFirstNavigableItemIDFromStore(activeSectionID);

			if (firstQID) {
			  $(BAAS.getBaasIds().questionContainerID)
				.prop("src", "")
				.prop("src", $('#pi').val() + '_' + firstQID + '.html');
			} else {
			  console.warn("⚠️ No valid question found to navigate.");
			}

			updatePaletteButtonClassesFromSessionStore(activeSectionID);
			updateStatusCountersFromStore(activeSectionID);
		  }
		}, 500);	

	}
}


async function acceptScreenSharing()
{	
		var result = false;		
		await startScreenCapture();
		result = await checkScreenSharingOnWithRequiredSource();		
		if(result==true){
			//closing the initalize exam environment popup on successful screen sharing
        	if(!BAAS.getCaptureCameraImage()){
        		triggerMsgLoader('off',undefined,undefined, undefined);	
        	}
			isScreenSharingOn = true;
			if(typeof onScreenSharingStreamEjected === "function")
			{
				videoScreenElem.srcObject.getVideoTracks()[0].addEventListener('ended', onScreenSharingStreamEjected);
			}
			triggerMsgLoader('off',undefined,undefined, undefined);	
			isPopupOn = 10;
		}
		else if(result==false){
			throwOutSinceScreenNotShared();
		}
}


function denyScreenSharing()
{
	isPopupOn = 10;
	throwOutSinceScreenNotShared();
}
	
function onLiveStreamStarted() {
	setInterval(function() { ImgCpture(EvidenceTypes.Camshot); }, parseInt(BAAS.getCameraImageCaptureInterval()) * 1000);
    setInterval(ImgUpload, (parseInt(BAAS.getCameraImageCaptureInterval()) + 5) * 1000);
    setInterval(checkCam, Math.floor(BAAS.getCameraImageCaptureInterval()*1000/3));
    var shouldDisplayLivecam = BAAS.getShouldDisplayLivecam();  // Add your logic to determine whether to display livecam or not
	if (shouldDisplayLivecam){
		document.getElementById('livecam').style.visibility = 'visible';
	}
}

function onStreamEjected()
{
	if(BAAS.getPartnerId()===0){pauseTimer();$('div.questions-area, div.palette').hide();};
	
//	if($('#captureScreenShot').val() == 'true' && navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined")
//	{
//		js.stopEvidenceCapture();
//	}
	if(BAAS.getCaptureScreenShot())
	{
		clearInterval(screenshotInterval);		
	}
	   
     baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("webCamReconnect"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
	};
	isPopupOn = BAAS.getBaasmsgPriority().get("webCamReconnect");
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		window.location.href = BAAS.getBaasRediUrls().onStreamEjected;
    },undefined);
}

function onCamError()
{
	if($(BAAS.getBaasIds().camPageID).is(':visible'))
	{
		$(BAAS.getBaasIds().camPrcd).attr('disabled', true);
		if(BAAS.getCaptureCameraImage() && window.deviceInfos != 'undefined' && window.deviceInfos.length > 0 && window.deviceInfos.some(device => 'videoinput' === device.kind) && $('#videoSource > option[value=""]').length > 0)
		//if($('#captureCameraImage').val() == 'true')
		{		    
	    	baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("browserAllowToCamera"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			isPopupOn = BAAS.getBaasmsgPriority().get("browserAllowToCamera");
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
		    },undefined);
		}
		else
		{
			$(BAAS.getBaasIds().camPageID).hide();
			$(BAAS.getBaasIds().examPageID).show();
			if(BAAS.getPartnerId()===0){adjustHeight();};
			$(BAAS.getBaasIds().questionContainerID).prop("src","").prop("src", $(BAAS.getBaasIds().frmLinkID).val());
		}
		return;
	}
	if($(BAAS.getBaasIds().examPageID).is(':visible'))
	{
		if(BAAS.getPartnerId()===0){pauseTimer();};
		$(BAAS.getBaasIds().examPageID).hide();
//		if($('#captureScreenShot').val() == 'true' && navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined")
//		{
//			js.stopEvidenceCapture();	
//		}		
		if(BAAS.getCaptureScreenShot())
		{			
			clearInterval(screenshotInterval);			
		}
		 
	    baasmsgs = {
		  [msgprop.text] : BAAS.getBaasmsglist().get("webCamDisconnectedDuetoHalted"),
		  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
		  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
		};
		isPopupOn = BAAS.getBaasmsgPriority().get("webCamDisconnectedDuetoHalted");
		triggerMsgLoader('on',baasmsgs,function () {    	
			triggerMsgLoader('off');
			window.location.href =BAAS.getBaasRediUrls().onCamError;
	    },undefined);
		return;
	}
}


function onStreamStopped()
{
	$(BAAS.getBaasIds().camPrcd).attr('disabled', true);
//	if($('#captureScreenShot').val() == 'true' && navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined")
//	{
//		js.stopEvidenceCapture();	
//	}
	if(BAAS.getCaptureScreenShot())
	{		
		clearInterval(screenshotInterval);		
	}
}

function onSBEvidenceError()
{
	if(BAAS.getPartnerId()===0){pauseTimer();};
	baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("internalBrowserError"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
	};
	isPopupOn = BAAS.getBaasmsgPriority().get("internalBrowserError");
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		window.location.href = BAAS.getBaasRediUrls().onSBEvidenceError;
    },undefined);
}

function captureEvidence(action,dualRecn){
	if(action=='Save')
	{
		processImage(EvidenceTypes.SSItemSubmit,0,dualRecn,null,null);
		processImage('csisb',0,null,null,null);
	}
	else if(action=='Skip')
	{
		processImage(EvidenceTypes.SSItemSkip,0,null,null,null);
		processImage(EvidenceTypes.CSItemSkip,0,null,null,null);
		triggerMsgLoader('off',undefined,undefined, undefined);
		isPopupOn=10;
	}
	else if(action=='Reset')
	{
		processImage(EvidenceTypes.SSItemReset,0,dualRecn,null,null);
		processImage(EvidenceTypes.CSItemReset,0,null,null,null);
		triggerMsgLoader('off',undefined,undefined, undefined);
		isPopupOn=10;
	}
}


function processImage(evidenceType, fc_len,dualRecn, base64Obj,itemId) {
	var toProcessImage = ((isCamConnected == true || BAAS.getCaptureScreenShot()) ? true : false);
	if(toProcessImage == true){
		try
		{
			var base64 = '';
			var height = 0;
			var width = 0;
			var data='';
			
			if(base64Obj !== null){
				base64 = base64Obj;
			} else {
				if(evidenceType==EvidenceTypes.Camshot || evidenceType==EvidenceTypes.CSItemSkip || evidenceType==EvidenceTypes.CSItemSubmit || evidenceType==EvidenceTypes.CSWarningMultiFace || evidenceType==EvidenceTypes.CSWarningNoFace || evidenceType==EvidenceTypes.CSCandidate || evidenceType==EvidenceTypes.CSWarningFocusOut || evidenceType==EvidenceTypes.CSWarningProctor || evidenceType==EvidenceTypes.CSIDCard || evidenceType==EvidenceTypes.CSItemReset)
				{
					base64 = getImageFromVideoAsBase64('image/jpeg', document.querySelector("video#livecam"));
					if(evidenceType==EvidenceTypes.CSCandidate || (base64 == "data:," && !$(BAAS.getBaasIds().examPageID).is(':visible')))
					{
						base64 = getImageFromVideoAsBase64('image/jpeg', document.querySelector("video#previewCam"));
					}
				} else {
					base64 = getImageFromVideoAsBase64ForScreenshot('image/jpeg', document.querySelector("video#videoScreen"));
				}
			}
			
			if(base64 != null && model != null)
			{
				var img = document.createElement("IMG");
				loadImage(base64).then(img=>
				{		
					if(evidenceType==EvidenceTypes.Camshot || evidenceType==EvidenceTypes.Screenshot || evidenceType==EvidenceTypes.CSItemSkip || evidenceType==EvidenceTypes.CSItemSubmit || evidenceType==EvidenceTypes.CSWarningMultiFace || evidenceType==EvidenceTypes.CSWarningNoFace || evidenceType==EvidenceTypes.CSWarningFocusOut || evidenceType==EvidenceTypes.CSCandidate || evidenceType==EvidenceTypes.CSWarningProctor || evidenceType==EvidenceTypes.CSIDCard || evidenceType==EvidenceTypes.CSItemReset)
					{
						if(evidenceType==EvidenceTypes.CSIDCard)
						{
							height = img.height;
							width = img.width;
						}else{
							height = 300;
							width = 300;
						}
					}
					else if(evidenceType==EvidenceTypes.SSItemSkip || evidenceType==EvidenceTypes.SSItemSubmit || evidenceType==EvidenceTypes.SSWarningMultiFace || evidenceType==EvidenceTypes.SSWarningNoFace || evidenceType==EvidenceTypes.SSWarningFocusOut || evidenceType==EvidenceTypes.SSCandidate || evidenceType==EvidenceTypes.SSWarningProctor || evidenceType==EvidenceTypes.SSItemReset)
					{
						height = (BAAS.getSsRes() * img.height)/100;
						width = (BAAS.getSsRes() * img.width)/100;
					}
					var canvas = document.createElement('canvas');
					canvas.width = width;
					canvas.height = height+20;
					var ctx = canvas.getContext('2d');		
					//ctx.drawImage(img, 0, 0, width, height);
					if(evidenceType==EvidenceTypes.CSIDCard){
					ctx.filter = 'contrast(1.6 ) brightness(1.1) saturate(1.4) ';
					ctx.drawImage(img,l1-5,t1-5,w1+10,h1+10,0,0,img.width,img.height);
					}else
					{
						ctx.drawImage(img, 0, 0, width,height);
					}
					ctx.font = "10pt Arial";
					ctx.fillStyle = "White";
					/*var options = {
					  year: 'numeric',
					  month: '2-digit',
					  day: '2-digit',
					  hour: '2-digit',
					  minute: '2-digit',
					  second: '2-digit',
					  hour12: true
					};
					var dt = new Date().toLocaleString('en-IN', options).replace(',',' ');*/
					ctx.fillText(sdt, 0, height+15);						
					ctx.font = "10pt Arial";
					ctx.fillStyle = "White";
					if(evidenceType == EvidenceTypes.SSWarningNoFace || evidenceType == EvidenceTypes.SSWarningMultiFace || evidenceType == EvidenceTypes.CSWarningNoFace || evidenceType == EvidenceTypes.CSWarningMultiFace)
					{
						ctx.beginPath();
						ctx.lineWidth = "5";
						ctx.strokeStyle = "orange";
						ctx.rect(2, 2, width-4, height-5);
						ctx.stroke();
					}
					if(evidenceType == EvidenceTypes.Camshot && (fc_len == 0 || fc_len > 1))
					{
						ctx.beginPath();
						ctx.lineWidth = "5";
						if(fc_len == 0)
						{
							ctx.strokeStyle = "red";
						}	
						if(fc_len > 1)
						{
							ctx.strokeStyle = "blue";
						}
						ctx.rect(2, 2, width-4, height-5); 
						ctx.stroke(); 
					}	
					var exif = {};

					itype=$(BAAS.getBaasIds().questionContainerID).contents().find('#itype').val()
					var iid=0;
					if(itemId!=null || itemId!=undefined){
						iid=itemId;
						itype='PRT';
					}else{
						iid=$(BAAS.getBaasIds().questionContainerID).contents().find('#curitemID').val();
					}
					
					let refkey1 = BAAS.getRefKey1(),refkey2 = BAAS.getRefKey2(),refkey3 = BAAS.getRefKey3(),refkey4 = BAAS.getRefKey4(),refkey5 = BAAS.getRefKey5(),refkey6 = BAAS.getRefKey6(),refkey7 = BAAS.getRefKey7(),refkey8 = BAAS.getRefKey8(),refkey9 = BAAS.getRefKey9(), refkey10 = BAAS.getRefKey10();
					let partnerId = BAAS.getPartnerId();
					if(partnerId==0){
						if(iid==null || iid==undefined)
						{
							iid=0;
						}
						if(evidenceType==EvidenceTypes.Camshot || evidenceType==EvidenceTypes.Screenshot || evidenceType==EvidenceTypes.CSCandidate || evidenceType==EvidenceTypes.SSCandidate || evidenceType==EvidenceTypes.CSIDCard)
						{
							data = `ty=`+evidenceType+`,fc=${fc_len},bl=0,wh=0,vc=${$('#vc').val()},vi=${$('#vi').val()},cc=${$('#cc').val()},ci=${$('#ci').val()},ei=${$('#ei').val()},pi=${$('#pi').val()},ef=e,ts=${sdt},pti=${partnerId}`;
						}
						else if(evidenceType==EvidenceTypes.SSItemSubmit || evidenceType==EvidenceTypes.SSItemReset){ //for itemsave candidateAnswer
							if(dualRecn==null){dualRecn= {}};
							data = `ty=`+evidenceType+`,fc=${fc_len},bl=0,wh=0,vc=${$('#vc').val()},vi=${$('#vi').val()},cc=${$('#cc').val()},ci=${$('#ci').val()},ei=${$('#ei').val()},pi=${$('#pi').val()},ef=e,ts=${sdt},iid=${iid},oid=${dualRecn.options},ceid=${$('#ceid').val()},subiid=${dualRecn.subItemid},ceiid=${dualRecn.ceiid},itype=${itype},typedTxt=${dualRecn.typedText},cmpsData=${dualRecn.dataofCMPS},subTypeCMPSMQT=${dualRecn.subItemTypeofCMPSMQT},pti=${partnerId}`;
						}
						else{// with ItemID
							data = `ty=`+evidenceType+`,fc=${fc_len},bl=0,wh=0,vc=${$('#vc').val()},vi=${$('#vi').val()},cc=${$('#cc').val()},ci=${$('#ci').val()},ei=${$('#ei').val()},pi=${$('#pi').val()},ef=e,ts=${sdt},iid=${iid},pti=${partnerId}`;
						}
					}else{
						/*
							pti (Partner ID): Identifies the Partner platform where the image is captured, such as ExamLive, ERA, or SOLAR.
							ty (Evidence Type): Indicates the type of evidence captured, distinguishing between a Camshot (c) and a Screenshot (s).
							fc (Face Count): Represents the number of faces detected in the image.
							bl (Black Color %): Indicates the percentage of black color in the image.
							wh (White Color %): Represents the percentage of white color in the image.
							ef (Exam Type): Specifies the type of academic activity associated with the image, such as Challenge (c), Assignment (a), or Exam (e).
							ts (Date Time Stamp): Refers to the date and time when the image was captured, formatted as d/M/yyyy hh:mm:ss tt.
							refKey to refKey10 would set third party application
						*/
						data = `ty=`+evidenceType+`,fc=${fc_len},bl=0,wh=0,ef=e,ts=${sdt},refkey1=${refkey1},refkey2=${refkey2},refkey3=${refkey3},refkey4=${refkey4},refkey5=${refkey5},refkey6=${refkey6},refkey7=${refkey7},refkey8=${refkey8},refkey9=${refkey9},refkey10=${refkey10},pti=${partnerId},pk=${BAAS.getPartnerLicenseKey()}`;
					}

					exif[piexif.ImageIFD.XPKeywords] = toUTF8Array(data);
					var exifObj = {"0th":exif};
					var exifStr = piexif.dump(exifObj);
					img.src = piexif.insert(exifStr, canvas.toDataURL('image/jpeg'));
					img.setAttribute('data-vc', `${$('#vc').val()}`);
					img.setAttribute('data-ei', `${$('#ei').val()}`);
					img.setAttribute('data-pi', `${$('#pi').val()}`);
					img.setAttribute('data-us', '0');

					var refkeys = [refkey1, refkey2, refkey3, refkey4, refkey5, refkey6, refkey7, refkey8, refkey9, refkey10];
					var refKeyStr = refkeys.filter(refkey => refkey !== null).join('/');
					if(partnerId==0 && (evidenceType==EvidenceTypes.Camshot || evidenceType==EvidenceTypes.Screenshot)){
								img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/${$('#ei').val()}/${$('#vc').val()}/${$('#pi').val()}/Thumbnails`);
					}else if(partnerId==0){
						if(evidenceType==EvidenceTypes.CSWarningMultiFace || evidenceType==EvidenceTypes.CSWarningNoFace || evidenceType==EvidenceTypes.SSWarningMultiFace || evidenceType==EvidenceTypes.SSWarningNoFace || evidenceType==EvidenceTypes.CSWarningFocusOut || evidenceType==EvidenceTypes.SSWarningFocusOut || evidenceType==EvidenceTypes.CSWarningProctor || evidenceType==EvidenceTypes.SSWarningProctor)
						{
							img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/${$('#ei').val()}/${$('#vc').val()}/${$('#pi').val()}/Warnings`);
						}
						else if(evidenceType==EvidenceTypes.CSItemSkip || evidenceType==EvidenceTypes.CSItemSubmit || evidenceType==EvidenceTypes.SSItemSkip || evidenceType==EvidenceTypes.SSItemSubmit || evidenceType==EvidenceTypes.SSItemReset)
						{
							img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/${$('#ei').val()}/${$('#vc').val()}/${$('#pi').val()}/Item`);
						}
						else if(evidenceType==EvidenceTypes.CSCandidate || evidenceType==EvidenceTypes.SSCandidate || evidenceType==EvidenceTypes.CSIDCard )
						{
							if(evidenceType!=EvidenceTypes.CSIDCard){
								img.setAttribute('data-btn', '1'); // data-btn value 1 means capture photo, 2 means capture id card
							}else{
								img.setAttribute('data-btn', '2');
							}
							img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/${$('#ei').val()}/${$('#vc').val()}/${$('#pi').val()}/Candidate`);
						}
					}else{
						if(evidenceType==EvidenceTypes.CSCandidate || evidenceType==EvidenceTypes.SSCandidate || evidenceType==EvidenceTypes.CSIDCard )
						{
							if(evidenceType!=EvidenceTypes.CSIDCard){
								img.setAttribute('data-btn', '1'); // data-btn value 1 means capture photo, 2 means capture id card
							}else{
								img.setAttribute('data-btn', '2');
							}
							img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/pti=${partnerId}/${refKeyStr}/Thumbnails`);
						}
						
						img.setAttribute('data-upurl', `${BAAS.getEvurl()}FileUploader/uploadEvidences/pti=${partnerId}/${refKeyStr}/Thumbnails`);
					}
					if(partnerId!=0 ){
						img.id = `bci_${refkey1}_${new Date().getTime()}.jpg`;
					}else{
						img.id = `bci_${$('#cc').val()}_${new Date().getTime()}.jpg`;
					}
					if(evidenceType=='c' || evidenceType=='csisk' || evidenceType=='csisb' || evidenceType=='cswmf' || evidenceType=='cswnf' || evidenceType=='csc' || evidenceType=='cswfo' || evidenceType=='cswp' ||evidenceType=='csidc' || evidenceType=='csirst')
					{
						$(BAAS.getBaasIds().upldArea).append(img);
					}
					else{
						$(BAAS.getBaasIds().upldAreaScreenShot).append(img);
					}
					img.onload=null;
					img = null;	
				})
			}
		}
		catch(e)
		{
			//ignore
		}
	}
}


function captureEvidenceOfPractical(action,itemID){

	if(action=='Save')
	{
		processImage('ssisb',0,null,null,itemID);
		processImage('csisb',0,null,null,itemID);
	}	
}


function loadImage(url) {
        return new  Promise(resolve => {
            const image = new Image();
            image.addEventListener('load', () => {
                resolve(image);
            });
            image.src = url; 
        });
}

async function ImgCpture(et)
{
	var showMultiFaceNoFacePopup=showMultiFaceNoFacePopupFlag;
	var base64 = getImageFromVideoAsBase64('image/jpeg', document.querySelector("video#livecam"));
	if(et==EvidenceTypes.CSCandidate || base64 == "data:,")
	{
		base64 = getImageFromVideoAsBase64('image/jpeg', document.querySelector("video#previewCam"));
	}
	if(base64 != null && model != null)
	{
		var img = document.createElement("IMG");
		img.src = base64;			
		img.onload = async() =>
		{
			const predictions = await model.estimateFaces(img, false);
			var fc_len = predictions.length;
			if(fc_len == 0 && (isPopupOn >= BAAS.getBaasmsgPriority().get("NoFaceWarningMsg")))
			{
			    showViolatioinCount();
				processImage(EvidenceTypes.CSWarningNoFace, fc_len,null,base64,null);
				if(showMultiFaceNoFacePopup && isPopupOn===10 && evCount > $('#violationCount').val())
				{			    	
			    	baasmsgs = {
					  [msgprop.text] : BAAS.getBaasmsglist().get("NoFaceWarningMsg"),
					  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
					  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
					};
					$('#loaderOverlay').hide();
					isPopupOn = BAAS.getBaasmsgPriority().get("NoFaceWarningMsg");
					triggerMsgLoader('on',baasmsgs,function () {    	
						triggerMsgLoader('off');
						if(BAAS.getCaptureScreenShot()){
							processImage('sswnf',0,null,base64,null);
						}
				    },undefined);
				}
			}
			else if(fc_len > 1 && (isPopupOn >= BAAS.getBaasmsgPriority().get("MultiFaceWarningMsg")))
			{
			    showViolatioinCount();
				processImage(EvidenceTypes.CSWarningMultiFace, fc_len,null,base64,null);
				if(showMultiFaceNoFacePopup && isPopupOn===10 && evCount > $('#violationCount').val())
				{					
			    	baasmsgs = {
					  [msgprop.text] : BAAS.getBaasmsglist().get("MultiFaceWarningMsg"),
					  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
					  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
					};
					$('#loaderOverlay').hide();
					isPopupOn = BAAS.getBaasmsgPriority().get("MultiFaceWarningMsg");
					triggerMsgLoader('on',baasmsgs,function () {    	
						triggerMsgLoader('off');
						if(BAAS.getCaptureScreenShot()){
							processImage('sswmf',0,null,base64,null);
						}
				    },undefined);
				}
			}
			if(et==EvidenceTypes.CSCandidate && (fc_len > 1 || fc_len == 0)){
				return;
			}else{
				processImage(et, fc_len,null,base64,null);
				if (!(fc_len == 0) && et==EvidenceTypes.Camshot) {
					videoElement = document.querySelector('video#livecam');	
    				isPossibleVirtualCam(function(isVirtualCam) {
				        if (!isVirtualCam) {
				           maxExecC = parseInt(BAAS.getCameraImageCaptureInterval()) * 2000;
				        }
				    });
				}
			}
			
		}
	}
}


function DataURIToBlob(dataURI) 
{
    const splitDataURI = dataURI.split(',');
    const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1]);
    const mimeString = splitDataURI[0].split(':')[1].split(';')[0];

    const ia = new Uint8Array(byteString.length);
    for (let i = 0; i < byteString.length; i++)
        ia[i] = byteString.charCodeAt(i);

    return new Blob([ia], { type: mimeString });
}

function toUTF8Array(str) 
{
    let utf8 = [];
    for (let i = 0; i < str.length; i++) {
        let charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
            utf8.push(0xc0 | (charcode >> 6),
                      0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
            utf8.push(0xe0 | (charcode >> 12),
                      0x80 | ((charcode>>6) & 0x3f),
                      0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
            i++;
            // UTF-16 encodes 0x10000-0x10FFFF by
            // subtracting 0x10000 and splitting the
            // 20 bits of 0x0-0xFFFFF into two halves
            charcode = 0x10000 + (((charcode & 0x3ff)<<10)
                      | (str.charCodeAt(i) & 0x3ff));
            utf8.push(0xf0 | (charcode >>18),
                      0x80 | ((charcode>>12) & 0x3f),
                      0x80 | ((charcode>>6) & 0x3f),
                      0x80 | (charcode & 0x3f));
        }
    }
    return utf8;
}

async function initFaceAPI()
{	
	tf.setBackend('wasm').then(() => console.log('backend changed to wasm!!'));
	/*let img = new Image();
	img.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQImWP4////fwAJ+wP9CNHoHgAAAABJRU5ErkJggg==";
	await faceapi.nets.tinyFaceDetector.loadFromUri("../resources/weights");
	var det = await faceapi.detectAllFaces(img, new faceapi.TinyFaceDetectorOptions());*/
	model = await blazeface.load();
}

function ImgUpload()
{
	var uploadFor=0; //0 Other, 1 csc, 2 csidc
	$(BAAS.getBaasIds().upldArea + ' > img[data-us=0]').each(function()
	{
		// us values
		// 0 Not yet uploaded
		// -1 upload failed
		// 1 current upload
		var formData = new FormData();
		var imgUrl=null;
		var uploadFor=0; 

		formData.append('file', DataURIToBlob($(this).attr('src')), $(this).attr('id'));
	
		$(this).attr('data-us', '1');
		if( $(this).attr('data-btn')!=undefined && $(this).attr('data-btn')!=null && $(this).attr('data-btn')=='1'){
			imgUrl=$(this).attr('src');
			uploadFor=1;
		}else if($(this).attr('data-btn')!=undefined && $(this).attr('data-btn')!=null && $(this).attr('data-btn')=='2'){
			imgUrl=$(this).attr('src');
			uploadFor=2;
		}
		
		$.ajax({
		    url: $(this).data('upurl'), 
		    type: "POST", 
		    cache: false,
		    contentType: false,
		    processData: false,
		    data: formData})
	        .done(function(e)
			{
				if(e.includes("uploadStatus=true") == true)
				{
					if( uploadFor==1)
					{
						uploadedCCI=true;
						$("#capImg img").attr('src', imgUrl);
						$('#cmsg').show();	
						$(BAAS.getBaasIds().cmsg).html(BAAS.getBaasmsglist().get('imgCapturedSuccessfully'));
						$("#capImg img").show();	
						$('#loaderOverlay').hide();
						$(BAAS.getBaasIds().faceMaskOverlay).hide();
						$(BAAS.getBaasIds().takeID).hide();
						$(BAAS.getBaasIds().takeCE).attr('disabled',true);
						
						if(BAAS.getIsIDCardRequired())	
						{						    
						    baasmsgs = {
							  [msgprop.text] : BAAS.getBaasmsglist().get("holdId"),
							  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
							  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
							};
							isPopupOn = BAAS.getBaasmsgPriority().get("holdId");
							triggerMsgLoader('on',baasmsgs,function () {    	
								//triggerMsgLoader('off');
								showIdCard();
						    },undefined);
						}					
					  
					}
					else if(uploadFor==2)
					{
						$("#capId img").attr('src', imgUrl);
						uploadedCID=true;
						$("#capId img").show();	
						$(BAAS.getBaasIds().takeID).show();
						$(BAAS.getBaasIds().imsg).show();
						$(BAAS.getBaasIds().camPrcd).attr('disabled',false);
						
					}
					
					$('#' + (e.split(',')[0].split('=')[1]).replace('.', '\\.')).remove();
				}
				else {
				    var imgId = (e.split(',')[0].split('=')[1]).replace('.', '\\.');
				    var $img = $('#' + imgId);
				    var retryCount = parseInt($img.attr('data-retry') || '0');

				    if (retryCount < 1) {
				        $img.attr('data-retry', '1');
				        $img.attr('data-us', '0'); // Reset for retry

				        setTimeout(() => {
				            ImgUpload(); // Retry once
				        }, 5000);
				    } else {
				        $img.attr('data-us', '-1'); // Mark permanently failed

				        // Show error message or popup
				        baasmsgs = {
				            [msgprop.text] : "Image upload failed after retry. Please check your internet connection or try again manually.",
				            [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				            [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				        };
				        isPopupOn = BAAS.getBaasmsgPriority().get("general"); // or use a specific key if available
				        triggerMsgLoader('on', baasmsgs, function () {
				            triggerMsgLoader('off');
							window.location.href = BAAS.getBaasRediUrls().onScreenSharingStreamEjected;
				        });
				    }

				    $('#loaderOverlay').hide(); // Always hide loader after any attempt
				}


	        })
			.fail(function(jqXHR, textStatus) {
				var $failedImgs = $(BAAS.getBaasIds().upldArea + ' > img[data-us=1]');
				$failedImgs.attr('data-us', '-1');

				// Hide loader to prevent UI freeze
				$('#loaderOverlay').hide();

				// Show meaningful error message
				baasmsgs = {
					[msgprop.text]: "Image upload failed due to server error or invalid URL. Please check your connection or try again.",
					[msgprop.b1txt]: BAAS.getMsgBtnTxt().OK,
					[msgprop.b1c]: BAAS.getMsgbtncls().RED,
				};
				isPopupOn = BAAS.getBaasmsgPriority().get("general");
				triggerMsgLoader('on', baasmsgs, function () {
					triggerMsgLoader('off');
					window.location.href = BAAS.getBaasRediUrls().onScreenSharingStreamEjected;
				});
			});

	});
}

function onPreviewStreamStarted()
{
	isPossibleVirtualCam(function(isVirtualCam)
	{
		if(isVirtualCam)
		{
			baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("staticImageShows"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			$('#loaderOverlay').hide();
			isPopupOn = BAAS.getBaasmsgPriority().get("staticImageShows");
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
				window.location.href = BAAS.getBaasRediUrls().isVirtualCam;
		    },undefined);
		}
		else
		{
			//$('#faceMaskOverlay').width(($('video').width()-20));
			//$('#faceMaskOverlay').height(($('video').height()-20));
			$(BAAS.getBaasIds().faceMaskOverlay).show();
			//onLiveStreamStarted();     //Piyusha
			//$('#camPrcd').attr('disabled', false);
		}
	});
}

function getImageFromVideoAsBase64(format, video)
{
	if(window.stream && window.stream.active)
	{
		var canvas = document.createElement('canvas');
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		canvas.getContext('2d').drawImage(video, 0, 0);
		return canvas.toDataURL(format);	
	}
	return null;
}

function onScreenSharingStreamEjected()
{	
	isScreenSharingOn=false;
	
	ImgUploadScreenShot(); //calling this method before throwing out of exam so as to try and upload any pending screenshots to be uploaded
	if(BAAS.getPartnerId()===0){pauseTimer();$('div.questions-area, div.palette').hide();};
    baasmsgs = {
	  [msgprop.text] : BAAS.getBaasmsglist().get("screenSharingStop"),
	  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
	  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
	};
	$('#loaderOverlay').hide();
	isPopupOn = BAAS.getBaasmsgPriority().get("screenSharingStop");
	triggerMsgLoader('on',baasmsgs,function () {    	
		triggerMsgLoader('off');
		window.location.href = BAAS.getBaasRediUrls().onScreenSharingStreamEjected;
    },undefined);
}

// declared this function separately for screenshot since it should not use the check for window.stream which is applicable for webcam implementation 
function getImageFromVideoAsBase64ForScreenshot(format, video)
{	
		var canvas = document.createElement('canvas');
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		canvas.getContext('2d').drawImage(video, 0, 0);
		return canvas.toDataURL(format);	
}

async function ImgCptureScreenShot(et)
{
	/*if($('#examPage').is(':visible'))		
	{
		processImage(EvidenceTypes.Screenshot,0,null);
	}
	else if(et==EvidenceTypes.SSCandidate){
		processImage('ssc',0,null);
	}*/
	processImage(et,0,null,null,null);
}

function ImgUploadScreenShot()
{	
	$(BAAS.getBaasIds().upldAreaScreenShot + ' >  img[data-us=0]').each(function()
	{
		// us values
		// 0 Not yet uploaded
		// -1 upload failed
		// 1 current upload
		var formData = new FormData();
		formData.append('file', DataURIToBlob($(this).attr('src')), $(this).attr('id'));
		$(this).attr('data-us', '1');
		$.ajax({
		    url: $(this).data('upurl'), 
		    type: "POST", 
		    cache: false,
		    contentType: false,
		    processData: false,
		    data: formData})
	        .done(function(e)
			{
				if(e.includes("uploadStatus=true") == true)
				{
					uploadedCSI=true;// check here only set true when et is ssc is uploaded
					$('#' + (e.split(',')[0].split('=')[1]).replace('.', '\\.')).remove();
				}
				else
				{
					$('#' + (e.split(',')[0].split('=')[1]).replace('.', '\\.')).attr('data-us','-1');
				}
	        })
			.fail(function(jqXHR, textStatu)
			{
				$(BAAS.getBaasIds().upldAreaScreenShot + ' > img[data-us=1]').attr('data-us','-1');;
			});
	});	
}


function checkScreenSharedAndCaptureScreenShot(et){	
	if(!isScreenSharingOn){				
		ImgUploadScreenShot(); //calling this method before throwing out of exam so as to try and upload any pending screenshots to be uploaded
		if(BAAS.getPartnerId()===0){pauseTimer(); $('div.questions-area, div.palette').hide();};
		baasmsgs = {
		  [msgprop.text] : BAAS.getBaasmsglist().get("screenSharingStop"),
		  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
		  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
		};
		$('#loaderOverlay').hide();
		triggerMsgLoader('on',baasmsgs,function () {    	
			triggerMsgLoader('off');
			window.location.href = BAAS.getBaasRediUrls().screenSharingStop;
	    },undefined);
	}					
	else{
		maxExecS = parseInt(BAAS.getScreenShotCaptureInterval()) * 2000;
		ImgCptureScreenShot(et);
	}
}

function onScreenSharingStarted()
{
	screenshotInterval = setInterval(function() {checkScreenSharedAndCaptureScreenShot(EvidenceTypes.Screenshot);}, parseInt(BAAS.getScreenShotCaptureInterval()) * 1000);
	setInterval(ImgUploadScreenShot, (parseInt(BAAS.getScreenShotCaptureInterval()) + 5) * 1000);
}

function onPreviewLiveStreamStarted()		
{		
	/*if(BAAS.getPartnerId()==0){
		ImgCpture(EvidenceTypes.CSCandidate);	
	} else {
		ImgCpture(EvidenceTypes.Camshot);	
	}*/	
	ImgCpture(EvidenceTypes.CSCandidate);
	ccsInterval = setInterval(ImgUpload, 100);		
}		
function onPreviewScreenSharingStarted()		
{		
	/*if(BAAS.getPartnerId()==0) {
		checkScreenSharedAndCaptureScreenShot(EvidenceTypes.SSCandidate);
	} else {
		checkScreenSharedAndCaptureScreenShot(EvidenceTypes.Screenshot);
	}*/
	checkScreenSharedAndCaptureScreenShot(EvidenceTypes.SSCandidate);
	cssInterval = setInterval(ImgUploadScreenShot, 100);		
}

function onErrorStream()
{
	if(isPopupOn>BAAS.getBaasmsgPriority().get("NoFaceWarningMsg") && (Number.isNaN(maxExecC) || maxExecC==0 || maxExecC <= 0)){
		baasmsgs = {
		  [msgprop.text] : BAAS.getBaasmsglist().get("NoFaceWarningMsg"),
		  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
		  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
		};
		$('#loaderOverlay').hide();
		isPopupOn = BAAS.getBaasmsgPriority().get("NoFaceWarningMsg");
		triggerMsgLoader('on',baasmsgs,function () {    	
			triggerMsgLoader('off');			
	    },undefined);
	}
	
	isPossibleVirtualCam(function(isVirtualCam)
	{
		if(isVirtualCam)
		{
			baasmsgs = {
			  [msgprop.text] : BAAS.getBaasmsglist().get("staticImageShows"),
			  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
			  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
			};
			$('#loaderOverlay').hide();
			isPopupOn = BAAS.getBaasmsgPriority().get("staticImageShows");
			triggerMsgLoader('on',baasmsgs,function () {    	
				triggerMsgLoader('off');
				window.location.href = BAAS.getBaasRediUrls().isVirtualCam;
		    },undefined);
		}
	});
}

function onCamAndScreenStream(streamType) {
    if (streamType === 'cam') {
        camSReady = true;
    } else if (streamType === 'screen') {
        screenSReady = true;
    } else if (regInterval !== undefined && regInterval !== 0 && streamType === 'none') {
        regInterval = setInterval(() => onCamAndScreenStream('none'), 2000);
    }
    var dtype = navigator.userAgent.toLowerCase().includes("windows") || navigator.userAgent.toLowerCase().includes("macintosh");
    if ((BAAS.getCaptureCameraImage() ? camSReady : true) && ((BAAS.getCaptureScreenShot() && dtype) ? screenSReady : true)) {
        if (BAAS.getCaptureScreenShot() && dtype && captureCameraImage) {
            onLiveStreamStarted();
            onScreenSharingStarted();
            clearInterval(regInterval);
           	maxExecC = parseInt(BAAS.getCameraImageCaptureInterval()) * 2000;
        } else if (BAAS.getCaptureScreenShot() && dtype) {
            onScreenSharingStarted();
            clearInterval(regInterval);
        } else if (BAAS.getCaptureCameraImage()) {
            onLiveStreamStarted();
            clearInterval(regInterval);
            maxExecC = parseInt(BAAS.getCameraImageCaptureInterval()) * 2000;
        }
    }
}

function checkCam() {
	var camint = parseInt(BAAS.getCameraImageCaptureInterval());
    if (maxExecC <= 0 || (maxExecC > camint*2000)) {
        onErrorStream();
    }else{
        maxExecC -= Math.floor(camint*1000/3);
    }
}

function checkCameraConnection() {
	if($(BAAS.getBaasIds().examPageID).is(':visible') && BAAS.getCaptureCameraImage()){
	 	document.querySelector('video#livecam').click();
		videoElement = document.querySelector('video#livecam');
	    if (Number.isNaN(maxExecC) || maxExecC==0) {
	        onErrorStream();
	    }else{
		    onErrorStream();
	    }
	}
}

// Main periodic function
/*setInterval(() => {
    monitorUploadTime($('#ci').val(), $('#ei').val(), $('#pi').val()); // Example candidateId, examEventId, paperId
}, 120000); // Check every 10 seconds*/

function monitorUploadTime(candidateId, examEventId, paperId) {
    $.ajax({
        url: `${$('#evurl', window.parent.document).val()}FileUploader/isUploadDelayed`,
        type: 'GET',
        data: {
            candidateId,
            examEventId,
            paperId,
            thresholdMinutes: TIME_DIFF_THRESHOLD_MINUTES
        },
        success: function(delayed) {
            if (delayed === true) {
                uploadMissCount++;

                if (uploadMissCount >= 3) {
                    baasmsgs = {
                        [msgprop.text]: BAAS.getBaasmsglist().get("imgUploadFailedErrorMsg"),
                        [msgprop.b1txt]: BAAS.getMsgBtnTxt().OK,
                        [msgprop.b1c]: BAAS.getMsgbtncls().RED,
                    };
                    isPopupOn = BAAS.getBaasmsgPriority().get("imgUploadFailedErrorMsg");
                    triggerMsgLoader('on', baasmsgs, function () {
                        triggerMsgLoader('off');
                        window.location.href = BAAS.getBaasRediUrls().throwOutSinceImgUploadFailed;
                    });
                }
            } else {
                uploadMissCount = 0; // reset if upload is okay
            }
        }
    });
}

