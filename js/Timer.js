var x="";
var ExamDuration = 0;
var TimeSpent = 0;
var up;
var timerID = null;
var min1, sec1;
var cmin1, csec1, cmin2, csec2;
var updateCandTime=0;
var configUpdatetime = 60;
var isReady = false;

//Start by harshadd
var endExamEnable;
var isOfflineMode=false;
//End by harshadd

$(document).ready(function(){
	if ($('#updateElapsedTime').val()) 
	{
		configUpdatetime = $('#updateElapsedTime').val();
	}
	ExamDuration = parseInt($('#hidTtlDuration').val());
	endExamEnable = parseInt(((parseFloat($('#endExamEnablePercentage').val()) / 100) * ExamDuration) / 60);
	TimeSpent = $('#hidelapsedTimeDuration').val();
	x = $('#timeLeft').val();

	isOfflineMode=$('#isofflineMode').val();

		// Get CEID from sessionStorage
	if(isOfflineMode=="true"){
		const ceid = parseInt(sessionStorage.getItem("ceid"), 10);

		// Load from DB
		getElapsedTime(ceid).then(stored => {
		TimeSpent = stored || parseInt($('#hidelapsedTimeDuration').val());
		$('#hidelapsedTimeDuration').val(TimeSpent);

		// Calculate remaining time
		const remaining = ExamDuration - TimeSpent;
		const min = Math.floor(remaining / 60);
		const sec = remaining % 60;
		x = `${min}:${sec < 10 ? '0' + sec : sec}`;
		
		Down(); // ✅ Start the timer from correct position
		});
	}
	
	//Down();
	if(isOfflineMode!="true"){
		RegEvent();
	}		
	
	isReady = true;
});

window.onbeforeunload = function()
{
    $('#time-text').trigger('updateDBTime');
}

var fldtmupdt = 0;
var stopFurtherAjax = false; // Add this flag

function RegEvent() {
    $('#time-text').on('updateDBTime', function(e) {
        if (stopFurtherAjax) return; 

        $.ajax('../commonExam/hidTops/' + TimeSpent, {
            dataType: 'json',
            success: function(data, status, xhr) {
                /*fldtmupdt = 0;
                if (isPopupOn === -1) {
                    triggerMsgLoader('off');
                }*/
            },
            error: function(jqXhr, textStatus, errorMessage) {
                console.log('Error in time sync: ' + errorMessage);
                /*fldtmupdt++;
                console.log("Time sync fail count:", fldtmupdt);
				console.log("------ AJAX ERROR DETAILS ------");
				       console.log("HTTP Status Code      :", jqXhr.status);
				       console.log("Status Text           :", jqXhr.statusText);
				       console.log("Error Type (textStatus):", textStatus);
				       console.log("Error Message         :", errorMessage);
				       console.log("Full jqXhr Object     :", jqXhr);
				       console.log("Response Text         :", jqXhr.responseText);
				       console.log("Ready State           :", jqXhr.readyState);
				       console.log("------ END ERROR DETAILS ------");

                if (fldtmupdt >= 2 && isPopupOn !== -1) {
                    triggerMsgLoader('off');

                    const baasmsgs = {
                        [msgprop.text]:
                            '1. There is a problem in connecting to the server. This may be due to lost connectivity.<br>' +
                            '2. Please close the browser, check the internet connectivity.<br>' +
                            '3. If the internet is working, re-open the browser and login again to continue the exam.<br>' +
                            '4. If the problem persists, please change the system.',
                        [msgprop.b1txt]: BAAS.getMsgBtnTxt().OK,
                        [msgprop.b1c]: BAAS.getMsgbtncls().RED,
                    };

                    isPopupOn = -1;

                    triggerMsgLoader('on', baasmsgs, function () {
                        stopFurtherAjax = true; 
                        document.getElementById("offlineMessage").style.display = "block";
                    });
                } else {
                    setTimeout(function () {
                        $('#time-text').trigger('updateDBTime');
                    }, 20000);
                }*/
            }
        });
    });
}

function attemptCloseTab() {
    // Try to close the tab (works only if opened via JS)
    window.open('', '_self').close();

    // If close fails, hide everything else and show a message
    document.body.innerHTML = '';
    document.body.style.background = '#039d8f';
    document.body.style.color = '#fff';
    document.body.style.fontFamily = 'sans-serif';
    document.body.style.padding = '40px';
    document.body.innerHTML = '<h2>Connection Lost</h2><p>Please close this tab manually.</p>';
}

function pauseTimer()
{
	clearTimeout(timerID);
	timerID = null;
	$('#time-text').trigger('updateDBTime');
	x = `${cmin2}:${csec2}`;
}

function resumeTimer()
{
	if(timerID == null)
	{
		Down();
	}
}

//Timer functions
function Minutes(data) {
    for (var i = 0; i < data.length; i++) if (data.substring(i, i + 1) == ":") break;
    return (data.substring(0, i));
}

function Seconds(data) {
    for (var i = 0; i < data.length; i++) if (data.substring(i, i + 1) == ":") break;
    return (data.substring(i + 1, data.length));
}

function Display(min, sec) {
    var disp;
    if (min <= 9) disp = " 0";
    else disp = " ";
    disp += min + ":";
    if (sec <= 9) disp += "0" + sec;
    else disp += sec;
    return (disp);
}

function Down() {
    //alert(x);
    //cmin2=1*Minutes(document.sw.beg2.value);
    cmin2 = 1 * Minutes(x);
    //csec2=0+Seconds(document.sw.beg2.value);
    csec2 = 0 + Seconds(x);
    ++csec2; //by zaheer 23-06-05
    timerID = setInterval(DownRepeat, 1000);
}

var flgshwd = false;
function DownRepeat() {

	//section check
	if($('a[id^=secNM][data-active=1]').next('[id^=secNM]').length > 0 && $('a[id^=secNM][data-active=1]').data('restrict') == true && TimeSpent == $('a[id^=secNM][data-active=1]').data('time'))
	{
		$('[id^=secNM]').trigger('ChangeActiveSection',[$('a[id^=secNM][data-active=1]').next('[id^=secNM]').data('id'),'y']);	
		$('#time-text').trigger('updateDBTime');		
	}	

	//to update elapsed time
	if(TimeSpent == 0 || updateCandTime == configUpdatetime)
		{		
		if(isOfflineMode=="true"){
			const ceid = parseInt(sessionStorage.getItem("ceid"), 10);
			saveElapsedTime(ceid, TimeSpent);
		}
		$('#time-text').trigger('updateDBTime');
		updateCandTime=0;
		}	

		
    if (TimeSpent < (ExamDuration)) {
        TimeSpent++;
        updateCandTime++;       
        //alert(TimeSpent);
        document.getElementById("time-text").innerHTML = TimeSpent;        
        /* document.getElementById("hdnTime").value = TimeSpent */
    }
    csec2--;
    if (csec2 == -1) {
        csec2 = 59;
        cmin2--;
    }

    //start harshadd
	//allow end test with help of EndExamEnablePercentage
    if (cmin2 == (endExamEnable) && csec2 == 0) {
    	$('#endTest').removeClass("disabled");
	 }
    
    if (cmin2 < (endExamEnable) && $('#endTest').hasClass("disabled")) {
    	$('#endTest').removeClass("disabled");
	 }
    
    if (cmin2 > (endExamEnable) && $('#endTest').hasClass("disabled")==false) {
    	$('#endTest').addClass("disabled");
	 }
    //end harshadd
    
    function showPopUp(){
		$('#TimeUpplzWait').hide();
		$('#TimeUpproceed').show();
		$('#closemodal').show();	
	}
	// === utility for autosave in offline mode ===
	async function autoSaveItem($qContainer) {
		const win = $qContainer[0].contentWindow.document;

		// get item ID
		const iid = $(win).find('#itemID').val();   // adjust if your DOM id is different
		const typedText = $(win).find('#answerText').val() || ""; 
		const isStatus = $(win).find('#ItemStatus').val() || 3;
		const dt = new Date().toISOString();

		// open DB
		const db = await openDB('examDB', 1);
		const tx = db.transaction('examData', 'readwrite');
		const store = tx.objectStore('examData');

		// get exam JSON (keyed by exam id)
		const examId = $('#examId').val();
		const examData = await store.get(examId);

		if (examData) {
			for (let sec of examData.sec) {
				let item = sec.items.find(it => it.iid == iid);
				if (item) {
					item.typedText = typedText;
					item.is = isStatus;
					item.dt = dt;
					item.review = 0;
					break;
				}
			}
			await store.put(examData, examId);
		}

		await tx.done;
		console.log("✅ Autosaved item", iid);
	}

   //Added by Vikas for change the timer color while 30 sec remain
    if (cmin2 == 0 && csec2 < 30) {
        document.getElementById("time-text").innerHTML = Display(cmin2, csec2);
        var lbl = document.getElementById("time-text");
        lbl.style.color = "red";
        if ($('#testType').val() === 'group')
   	 	{
	        $('#clkImg').hide();
	        $('#clkImgWarn').show();
   	 	}
    }
    else {
        document.getElementById("time-text").innerHTML = Display(cmin2, csec2);        
    }
    cmin1=Math.floor(($('a[id^=secNM][data-active=1]').data('time') - TimeSpent)/60);
    $('a[id^=secNM][data-active=1]').find('span').text(Display(cmin1, csec2));
    
    if ((cmin2 == 0) && (csec2 == 0)) {
    	clearTimeout(timerID);
    	//hide all modals
		$(".examModal").modal("hide");
		//hide simulation modal START
		$(".flashContentOverleyDiv").hide();
		$(".mainFlashContentDiv").hide();
		//hide simulation modal END
		$('#TimeUpplzWait').show();
		$('#TimeUpproceed').hide();
		$('#closemodal').hide();
		//$('#BtnmodalEndTest').trigger('click');
		var timeUpButton = document.getElementById("BtnmodalEndTest");
		timeUpButton.click();
		if(isOfflineMode=="true"){
			
			updateEndExamStatusInIndexedDB();
			  // === OFFLINE MODE: directly show proceed after delay ===
    
			setTimeout(function () {
				$('#TimeUpplzWait').hide();
				$('#TimeUpproceed').show();
				$('#closemodal').show();
			}, 200);
    
		}
    	
    	if(navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined"){
    		js.forceCloseApp();
    	}
    	// to stop and upload audio recording if audio evidence are enabled
    	if (($('#isVoiceRecordingEnabled').val()=="true") && (typeof window.stopRecordingIfOngoing === "function")){
			(async () => {
			    await window.stopRecordingIfOngoing();
			 })();
		}
    	//this IF condition is for autosave mode functionality
    	if($('#testType').val() === 'solo' && $('#autoSaveItem').val() == 'true' &&
    	   $('#QuestionContainer').contents().find('input[id^=optionsAns]').length > 0 &&
    	   $('#QuestionContainer').contents().find('input[id^=optionsAns]:checked').length > 0)
    	{
    		if($('#AllowAnswerUpdate', window.parent.document).val() == 'true' || 
			 $('#QuestionContainer')[0].contentWindow.document.getElementById('mode').value=='off')
			{
				$('#QuestionContainer').contents().find('#hidExt').val("autoSaveItem"+"|"+TimeSpent); 
    			if(isOfflineMode=="true"){
					autoSaveItem($('#QuestionContainer'));  // update JSON in IndexedDB
				} else {
					$('#QuestionContainer').contents().find('#frmQues').submit();
				}
			}
			showPopUp();
    	}
    	else if($('#testType').val() === 'solo' && $('#autoSaveItem').val() == 'true' &&
	      $('#QuestionContainer').contents().find('option[id^=selOpt]').length > 0 &&
	      $('#QuestionContainer').contents().find('option[id^=selOpt]:selected').length > 0)
	  	{
		     //This code is added to select multiple language select box on submit
		     $('#QuestionContainer').contents().find('select option[id^=selOpt]:selected').each(function(){
		    	 $('#QuestionContainer').contents().find("select option[id="+ $(this).attr('id') +"]").prop('selected', true);
		     }); 
		     if($('#AllowAnswerUpdate', window.parent.document).val() == 'true' || 
				$('#QuestionContainer')[0].contentWindow.document.getElementById('mode').value=='off')
			 {
				$('#QuestionContainer').contents().find('#hidExt').val("autoSaveItem"+"|"+TimeSpent); 
	    		$('#QuestionContainer').contents().find('#frmQues').submit(); 
			 }
			 showPopUp();
    	}
		else if( $('#testType').val() === 'solo' && $('#autoSaveItem').val() == 'true' && 
			( $('#QuestionContainer')[0].contentWindow.document.getElementById('itype').value=='EW' ||
			$('#QuestionContainer')[0].contentWindow.document.getElementById('itype').value=='FQFA' ||
			$('#QuestionContainer')[0].contentWindow.document.getElementById('itype').value=='RWP' || 
			$('#QuestionContainer')[0].contentWindow.document.getElementById('itype').value=='EC' ||  
			($('#QuestionContainer')[0].contentWindow.document.getElementById('subitype') && $('#QuestionContainer')[0].contentWindow.document.getElementById('subitype').value=='EW')
			) )
		{
    	    $('#QuestionContainer').contents().find('#hidExt').val("autoSaveItem"+"|"+TimeSpent);
            
			if($('#QuestionContainer')[0].contentWindow.selectedFilesArr && $('#QuestionContainer')[0].contentWindow.selectedFilesArr.length > 0)
			{
				if($('#AllowAnswerUpdate', window.parent.document).val() == 'true' || 
				$('#QuestionContainer')[0].contentWindow.document.getElementById('mode').value=='off')
				{
					const now = new Date();
            		const timestamp = now.getTime();		
					$('#QuestionContainer')[0].contentWindow.uploadLongAnswerFile($('#QuestionContainer')[0].contentWindow.selectedFilesArr, timestamp).done(function(e){								
						if(e.includes("uploadStatus=true") == true)
						{	
							$('#QuestionContainer').contents().find('#frmQues').submit();					
						}
					})
				}
			}
			else {
				if($('#AllowAnswerUpdate', window.parent.document).val() == 'true' || 
				$('#QuestionContainer')[0].contentWindow.document.getElementById('mode').value=='off')
				{
				 $('#QuestionContainer').contents().find('#frmQues').trigger( "submit" );
				}
			}
			showPopUp();										
		}
   		else{
			//$('#time-text').trigger('updateDBTime');   	
	    	$('#hidOperations_TimeUp').attr('src','../commonExam/hidFrameendTest?t='+TimeSpent);
			$('#hidOperations_TimeUp').on('load',function(e){
				if($('#hidOperations_TimeUp').contents().find('#data').val() && $('#hidOperations_TimeUp').contents().find('#data').val().length > 0)
				{
					response = $('#hidOperations_TimeUp').contents().find('#data').val();
					if(response==200)
		    		{
						$('#TimeUpplzWait').hide();
						$('#TimeUpproceed').show();
						$('#closemodal').show();
		    		}else{
					  setTimeout(function () {
						$('#TimeUpplzWait').hide();
						$('#TimeUpproceed').show();
						$('#closemodal').show();
					}, 1000);
				}
				}
			});
		}
    }   
}

//const DB_NAME = 'ExamDB';
//const STORE_NAME = 'Answers';

// Open DB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('ExamDB', 1);

    request.onupgradeneeded = function (event) {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('Answers')) {
        db.createObjectStore('Answers', { keyPath: 'ceid' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Save TimeSpent
function saveElapsedTime(ceid, timeSpent) {
  openDB().then(db => {
    const tx = db.transaction('Answers', 'readwrite');
    const store = tx.objectStore('Answers');
    const getReq = store.get(ceid);
    getReq.onsuccess = () => {
      const data = getReq.result || { ceid };
      data.elapsedTime = timeSpent;
      store.put(data);
    };
  });
}

// Get TimeSpent
function getElapsedTime(ceid) {
  return openDB().then(db => {
    return new Promise((resolve) => {
      const tx = db.transaction('Answers', 'readonly');
      const store = tx.objectStore('Answers');
      const getReq = store.get(ceid);
      getReq.onsuccess = () => resolve(getReq.result?.elapsedTime || 0);
      getReq.onerror = () => resolve(0);
    });
  });
}