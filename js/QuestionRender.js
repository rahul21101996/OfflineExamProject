var canformsubmit=true;
var submit=0;
var mpc=0;
var ceiidForMpc=0;
var isplaying=false;
var isplayallowed=false;
var curRecording=0;
var $FontSizeaffectedElements;
var wc=[];
var hs_nonA_pts=[];
var isResetClik=false;
var dualRecn = {};
var selectedFilesArr = [];
var removedFilesArr = [];
var newlySelectedFiles = [];
// Initialize global store
var answerStore = {};

const msgprop2 = {
 	  text: "maintxt",
	  b1txt: "btn1txt",
	  b2txt: "btn2txt",
	  b1c: "btn1color",
	  b2c: "btn2color"
};
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
$(window).on('blur',function() 
{
	if(!isMobile)
	{
		parent.IframeBlur();
	}
});


$(document).ready(function(){
if(isMobile){
 $('#seImg').text('Capture Image');
}
$('#lnk'+$('#curitemID').val(),window.parent.document).focus(); //set the focus to current item id link to fix the issue for user away from screen popup not shown while attemtping the first question on exam start 
$('#myFileModal').on('hidden.bs.modal', function () {
    $('#fileContent').empty();
});
	var langflag=$('#langflag',window.parent.document).val();
		$('.markdown').each(function(){
			ClassicEditor.create(this, {
			    toolbar: {
			        items: [
			        	'heading',
			            '|',
			            'fontFamily',
			            'fontSize',
			            'fontColor',
			            'bold',
			            'italic',
			            'bulletedList',
			            'numberedList',
			            '|',
			            'alignment',
			            'outdent',
			            'indent',
			            '|',
			            'blockQuote',
			            'insertTable',
			            'undo',
			            'redo',
			            'specialCharacters',
			            'codeBlock'
			            
			        ]
			    },
				language: {
					// The UI will be English.
					ui: 'en',

					// But the content will be edited in Arabic.
					content: langflag
				}
			})
			.then( editor => {				
				
				editor.model.document.on( 'change', () => 
				{					
					editor.updateSourceElement();
				});

				editor.editing.view.document.on('paste', (evt,data) =>
				{			
					data.preventDefault();
					evt.stop();					 
				}, { priority: 'highest' } );

			})
			.catch(error => {
				console.log(error);				
			});
		
	});
		
		
$FontSizeaffectedElements = $(".questiondiv *").not('.palette1, .palette1 *');
$FontSizeaffectedElements.each(function() {
    var $this = $(this);
    $this.data("orig-size", $this.css("font-size"));
});
$("#btn-increase").on('click',function() {
    changeFontSize(1);
});

$("#btn-decrease").on('click',function() {
    changeFontSize(-1);
});

$("#btn-orig").on('click',function() {
	$FontSizeaffectedElements.each(function() {
        var $this = $(this);
        $this.css("font-size", $this.data("orig-size"));
    });
});
if(window.parent.dataURL!='')
{
	$(".exampage-hgt").css("background-image", "url('"+ window.parent.dataURL + "')");
}else{
	$(".exampage-hgt").css("background-image", "none");
}
$('.playbtn').hide();
$('#anscnt',window.parent.document).val($('#dbanscnt').val());
$('#notepad',window.parent.document).hide();
parent.$('#anscnt').trigger('updateAllCount');
if(navigator.userAgent.search('MOSB') >= 0 && $('#itype').val() == 'MP'){
	$('select').each(function(){
		$(this).fixCEFSelect();
	});
}
mpc = parseInt($('#mpc').val());
ceiidForMpc = parseInt($('#candidateExamItemIDForMpc').val());
/*	
if($('html').css('direction')=='ltr' && $('.scrollbar-outer').length>0)
{
	$('.scrollbar-outer').scrollbar();	
}
*/
$.ajaxSetup({ cache: false });
	$(document).on('mousedown',function(event){	
		if(event.which!=1)
			{
			return false;
			}
	});
	
	
	document.oncontextmenu = function() {return false;};
	if( ($('#AllowAnswerUpdate',window.parent.document).val()=='false' && $('#mode').val()!='off') || ($('#palletFwdOnly',window.parent.document).val()=='true' && $('#isLastItem').val()=='true'))
	{
		submit=1;
		$('[id^=optionsAns]').prop('disabled',true);		
		$('#Save, #cbReview, #Reset').addClass('disabled');
		$('#Save, #cbReview, #Reset').attr('disabled', true);
		//for praticle button
		$('.prtbtn, .openFlashbtn').addClass('disabled');
		$('.prtbtn, .openFlashbtn').attr('disabled', true);
		$('.openFlashbtn').removeClass('openFlashbtn');
	}
	$('#error',window.parent.document).hide();
	$('#error',window.parent.document).text('');
	$('#lblmessage',window.parent.document).hide();
	$('#lblmessage',window.parent.document).text('');	
	/*$('a[id^=Sublnk]').on('click',function(e)
	{
		e.preventDefault(); 		    	
    	if($(parentItemNoDiv).attr('data-fwdlk') == '1')
    		return;
    	if(isAnswerSaved())
   		{ 
        	$('#hidExt').val('loadCMPSMQTSubItem'); 
			$('#curitemID').val($(this).attr('data-parent')); 
			$('#cursubitemID').val($(this).data('subqid')); 
			isResetClik = true; 
        	//$('#frmQues').submit(); 
			$('#frmQues')[0].submit();
        	window.parent.QuestionContainer(e);
   		}    
    	else
		{
    		confrimQusChange($('#AttemptWithoutSaving').val(),$(this).attr('data-parent'),"cmpsmqtsi", $(this).data('subqid'));
		}
	});	*/
	$('a[id^=Sublnk]').on('click', function(e) {
    e.preventDefault();

	 $('#error',window.parent.document).hide();
	 $('#error',window.parent.document).text('');
     if (isOfflineMode) {
        const fileName = $(this).attr('data-offlinefile');

        $('a[id^=Sublnk]').removeClass('current');
        $(this).addClass('current');

         loadSubQuestion(fileName, this, function () {
				restorePreviousAnswerFromDB(); 
			});
        	getsetStatusCount();
        return;
    }
	
 

    // 🔵 Online mode (existing code remains unchanged)
    if ($(parentItemNoDiv).attr('data-fwdlk') == '1')
        return;

    if (isAnswerSaved()) {
        $('#hidExt').val('loadCMPSMQTSubItem');
        $('#curitemID').val($(this).attr('data-parent'));
        $('#cursubitemID').val($(this).data('subqid'));
        isResetClik = true;
        $('#frmQues')[0].submit();
        window.parent.QuestionContainer(e);
    } else {
        confrimQusChange($('#AttemptWithoutSaving').val(), $(this).attr('data-parent'), "cmpsmqtsi", $(this).data('subqid'));
    }
});


	/*$('#Reset').on('click',function(e){
		isResetClik=true;
		if($(this).hasClass('disabled'))
		{
			canformsubmit=false;
			e.preventDefault();			
		}
		if(submit==0)
		{			
			if(e.modal==null && $('#lnk'+$('#curitemID').val(),window.parent.document).attr('data-status') != clsnotans[0])
			{
				var event = jQuery.Event("click");
				event.target=e.target;
				event.modal='0';
				e.preventDefault();
			
			     baasmsgs = {
						  [msgprop2.text] : $('#resetConfirmMsg',window.parent.document).val(),
						  [msgprop2.b1txt] : $('#resetYesButton',window.parent.document).val(),
						  [msgprop2.b1c] : "btn btn-danger btn-sm",
						  [msgprop2.b2txt] : $('#resetNoButton',window.parent.document).val(),
						  [msgprop2.b2c] : "btn btn-success btn-sm",
						};
					window.parent.triggerMsgLoader('on',baasmsgs,function () {    	
							 //yes button
							window.parent.triggerMsgLoader('off');				
							$('#Reset').trigger(event);
							
					    },function () {    	
							//no button		   
				    	window.parent.triggerMsgLoader('off');
					    });
			    
			}
			else
			{
					if($('#itype').val() == 'CMPSMQT'){
						dualRecn.ceiid = $('#ceiid').val();
			     	}else{
			     		dualRecn.ceiid = $('#candidateExamItemID').val();
			     	}
				
				
				$('#frmQues')[0].reset();
				applyCls(clsnotans);
				if($('#itype').val() == 'CMPSMQT' && ($('[id^=Sublnk][data-status=ans]').length - 1)  > 0)
				{
					applyCls(clsPans);
					
				}
				
				window.parent.captureEvidence('Reset',dualRecn);
			}
		}
	});*/
$('#Reset').on('click', function(e){
	isResetClik = true;
	if($(this).hasClass('disabled')) {
		canformsubmit = false;
		e.preventDefault();
	}

	if(submit == 0) {			
		if(e.modal == null && $('#lnk' + $('#curitemID').val(), window.parent.document).attr('data-status') != clsnotans[0]) {
			// modal confirmation flow ...
			var event = jQuery.Event("click");
			event.target = e.target;
			event.modal = '0';
			e.preventDefault();

			baasmsgs = {
				[msgprop2.text]  : $('#resetConfirmMsg', window.parent.document).val(),
				[msgprop2.b1txt] : $('#resetYesButton', window.parent.document).val(),
				[msgprop2.b1c]   : "btn btn-danger btn-sm",
				[msgprop2.b2txt] : $('#resetNoButton', window.parent.document).val(),
				[msgprop2.b2c]   : "btn btn-success btn-sm",
			};
			window.parent.triggerMsgLoader('on', baasmsgs, function () {    	
				window.parent.triggerMsgLoader('off');				
				$('#Reset').trigger(event);
			}, function () {    	
				window.parent.triggerMsgLoader('off');
			});

		} else {
			if($('#itype').val() == 'CMPSMQT'){
				dualRecn.ceiid = $('#ceiid').val();
			} else {
				dualRecn.ceiid = $('#candidateExamItemID').val();
			}

			//  Reset DB + store
			let ceid      = parseInt(sessionStorage.getItem("ceid"), 10);
			let sectionId = dualRecn.sectionID = parseInt($('a[id^=secNM][data-active=1]', window.parent.document).data('id'), 10);
			let itemId    = $('#curitemID').val();

			if($('#itype').val() == 'CMPSMQT') {
				//  Find currently active subitem ID
				let subItemId =$('#cursubitemID').val();

				if(subItemId) {
					resetAnswerInDB(ceid, sectionId, itemId, subItemId); //  only reset that subitem
					//  Save for reload
					sessionStorage.setItem("reloadSubItemId", subItemId);
				} else {
					resetAnswerInDB(ceid, sectionId, itemId); // fallback → reset whole main item
				}
			} else {
				resetAnswerInDB(ceid, sectionId, itemId); //  default flow
			}

			//  Reset form + UI classes
			$('#frmQues')[0].reset();
			applyCls(clsnotans);

			if($('#itype').val() == 'CMPSMQT' && ($('[id^=Sublnk][data-status=ans]').length - 1) > 0) {
				applyCls(clsPans);
			}

			// evidence capture
			window.parent.captureEvidence('Reset', dualRecn);

			// ---  Force reload SAME QUESTION instead of next one ---
			const currentItemID = $('#curitemID').val();
			const currentPage   = $('#pi', window.parent.document).val() + "_" + currentItemID + ".html";
			$('#frmQues')[0].action = currentPage;  
			$('#frmQues')[0].submit();
		}
	}
});


	$('#Skip').on('click',function(e){		
		if($(this).hasClass('disabled'))
		{
			canformsubmit=false;
			e.preventDefault();			
		}
		if(submit==1)
		{
			e.preventDefault();
		}
	});
	$('#Next').on('click',function(e){	
		//for practical & simulation interface only.
		if($(this).hasClass('disabled'))
		{
			canformsubmit=false;
			e.preventDefault();			
		}
		if((submit==1) && (!$('#itype').val()=='PRT'))
		{
			e.preventDefault();
		}
	});
	$('#Save').on('click',function(e){
		//const button = this;
		//button.disabled = true; // Disable button to prevent multiple clicks
		        
		//var dualRecn = {};
		
		//adding sub item type of CMPSMQT
		dualRecn.subItemTypeofCMPSMQT=$('#itype').val() == 'CMPSMQT' ? $('#subitype').val() : $('#itype').val();
		
		if($(this).hasClass('disabled'))
		{
			canformsubmit=false;
			e.preventDefault();			
		}
		else if(submit==0)
		{				
		// used instances in dualRec object
		//subItemTypeofCMPSMQT= used for CMPSMQT sub item type
		//ceiid= used as candidate exam item id	for each item type except MM,CMPS & MP
		//subItemid= used only for CMPSMQT current sub item id 	
		//options= used for optionid's 
		//dataofCMPS=used for only MM,CMPS and MP item type in that getting currentSubItemId ,candidateExamItemId and optionid's and making one string by concatinating these three attribute
		//typedTxt=used for those item type whose answer in text format.
			switch($('#itype').val() == 'CMPSMQT' ? $('#subitype').val() : $('#itype').val()) 
			{
			    case "MCSC":
			    case "MCMC":
			    case "PI":
			    case "CMPS":
			    case "MM":
			    case "SCS":
			    case "TRUEFALSE":
			    case "YN":
			    
			     	if($('#itype').val() == 'CMPSMQT'){
						dualRecn.ceiid = $('#ceiid').val();
						//cursubitemID this id already use in some files and controller 
						dualRecn.subItemid =$('#cursubitemID').val();
			     	}else{
			     		dualRecn.ceiid = $('#candidateExamItemID').val();
			     	}
			     	
			     // this is for option ids
			     
			   		var formElement = $('#frmQues');
			   		
					var selOptions=[];
					var cmpstxt='';
					formElement.find('input[id^=optionsAns]:checked').each(function() {					      
					 
					    if(($('#itype').val() == 'CMPS') || ($('#itype').val() == 'MM')){
					     
 						 cmpstxt += ((cmpstxt.length > 0) ? '|||' : '') + $(this).parent().closest('div').find('#candidateExamItemID').val()+"_"+$(this).parent().closest('div').find('#fkItemIdInput').val()+"_"+$(this).val();
 						 
					    }else{
					         selOptions.push( $(this).val());
					    }
					 });
						dualRecn.opt=selOptions;
					if(cmpstxt!=''){
						dualRecn.dataofCMPS=cmpstxt;
					}
			    	
			   
			    	if($('input[id^=optionsAns]').length > 0 && $('input[id^=optionsAns]:checked').length <= 0)
					{
						showError($('#SelectOption',window.parent.document).val());
						canformsubmit=false;
						e.preventDefault();
					}
					else if($('input[id^=optionsAns]').length > 0 && $('input[id^=optionsAns]:checked').length > 0)
					{				
						if($(parentItemNoDiv).data('subcnt') > 0)
						{					
							if(e.modal==null && applypartialAns() && $('#palletFwdOnly', window.parent.document).val() == 'false')
							{
								var event = jQuery.Event("click");
								event.target=e.target;
								event.modal='0';

								/*$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#Partialsolve',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn2text',$('#stayOnSameQ',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text',$('#ProceedToNextQ',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-red');
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn2class','btn btn-success');
								
							    window.parent.triggerMsgLoader('on',function () {
							        //yes button
									window.parent.triggerMsgLoader('off');				
									$('#Save').trigger(event);
							    },function () {
							    	//no button		   
							    	window.parent.triggerMsgLoader('off');
							    });*/
							    
							    baasmsgs = {
									  [msgprop2.text] : $('#Partialsolve',window.parent.document).val(),
									  [msgprop2.b1txt] : $('#ProceedToNextQ',window.parent.document).val(),
									  [msgprop2.b1c] : "btn btn-danger btn-sm",
									  [msgprop2.b2txt] : $('#stayOnSameQ',window.parent.document).val(),
									  [msgprop2.b2c] : "btn btn-success btn-sm",
									};
								window.parent.triggerMsgLoader('on',baasmsgs,function () {    	
										 //yes button
										window.parent.triggerMsgLoader('off');				
										$('#Save').trigger(event);
										
								    },function () {    	
										//no button		   
							    	window.parent.triggerMsgLoader('off');
								    });
											    
							    return false;
							} 
							else if(e.modal==null && applypartialAns() && ('#palletFwdOnly', window.parent.document).val() == 'true')
							{
								showError($('#SelectOption',window.parent.document).val());
								canformsubmit=false;
							}
							else
							{
								canformsubmit=true;
								applyCls(applypartialAns() ? clsPans : clsans);	
								if($('#cbReview').is(":checked"))
							{
							forReview();
							}
							}
						}
						else
						{
							canformsubmit=true;
							applyCls(clsans);	
							if($('#cbReview').is(":checked"))
							{
							forReview();
							}
						}	
					}
			        break;
			    case "MP":
			    	 var formElement = $('#frmQues');
			   		 var cmpstxt='';
			   		 formElement.find('option[id^=selOpt]:selected').each(function() {					      
 						 
 						var candidateExamItemID = $(this).closest('tr').find('#candidateExamItemID').val();
					    var fkItemIdInput = $(this).closest('tr').find('#fkItemIdInput').val();
					    var optionID = $(this).val();
					    
					    if (candidateExamItemID && fkItemIdInput && optionID) {
					        cmpstxt += ((cmpstxt.length > 0) ? '|||' : '') + candidateExamItemID + "_" + fkItemIdInput + "_" + optionID;
					    }
					    
					 });
			   		
			    	dualRecn.dataofCMPS=cmpstxt;
			    	if($('option[id^=selOpt]').length > 0 && $('option[id^=selOpt]:selected').length <= 0)
					{
						showError($('#SelectOption',window.parent.document).val());
						canformsubmit=false;
					}
					else if($('option[id^=selOpt]').length > 0 && $('option[id^=selOpt]:selected').length > 0)
					{				
						if($(parentItemNoDiv).data('subcnt') > 0)
						{					
							if(e.modal==null && applypartialAns() && ('#palletFwdOnly', window.parent.document).val() == 'false')
							{
								var event = jQuery.Event("click");
								event.target=e.target;
								event.modal='0';

							/*	$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#Partialsolve',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn2text',$('#stayOnSameQ',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text',$('#ProceedToNextQ',window.parent.document).val());
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-red');
								$('#msgModalLoader',window.parent.document).attr('data-footerbtn2class','btn btn-success');
								
							    window.parent.triggerMsgLoader('on',function () {
							        //yes button
									window.parent.triggerMsgLoader('off');				
									$('#Save').trigger(event);
							    },function () {
							    	//no button		   
							    	window.parent.triggerMsgLoader('off');
							    });	*/	
							    
							     baasmsgs = {
									  [msgprop2.text] : $('#Partialsolve',window.parent.document).val(),
									  [msgprop2.b1txt] : $('#ProceedToNextQ',window.parent.document).val(),
									  [msgprop2.b1c] : "btn btn-danger btn-sm",
									  [msgprop2.b2txt] : $('#stayOnSameQ',window.parent.document).val(),
									  [msgprop2.b2c] : "btn btn-success btn-sm",
									};
								window.parent.triggerMsgLoader('on',baasmsgs,function () {    	
										 //yes button
										window.parent.triggerMsgLoader('off');				
										$('#Save').trigger(event);
										
								    },function () {    	
										//no button		   
							    	window.parent.triggerMsgLoader('off');
								    });
							    
							    return false;
							}
							else if(e.modal==null && applypartialAns() && ('#palletFwdOnly', window.parent.document).val() == 'true')
							{
								canformsubmit=false;
								showError($('#SelectOption',window.parent.document).val());
							}
							else
							{
								canformsubmit=true;
								applyCls(applypartialAns() ? clsPans : clsans);	
								if($('#cbReview').is(":checked"))
							{
							forReview();
							}
							}			
						}
						else
						{
							canformsubmit=true;
							applyCls(clsans);	
							if($('#cbReview').is(":checked"))
							{
							forReview();
							}
						}	
						//This code is added to select multiple language select box on submit
						$('select option[id^=selOpt]:selected').each(function(){
							$('tr[id^=sidiv]').find("select option[id="+ $(this).attr('id') +"]").prop('selected', true);
						});
					}
			        break;
			    case "MTC":
			    case "SQ":
					var noOfColumn = $('#noOfColumn').val();
					if($('#ans > div[id^=div] > div[id^=opt]').length == Number(noOfColumn)) 
					{
						var typedTxt = "";
						for (var i = 0; i < noOfColumn; i++) {
							if($('#itype').val()=="SQ" && $('#sequencingType').val()=="IMAGE"){
								typedTxt += ($('#ans > div[id=div'+i+'] > div[id^=opt]').attr('column'))+(i==Number(noOfColumn)-1 ? " " : ",");
							
							}
							else{
								typedTxt += " " + $("#div" + i).text();
								
							}
								dualRecn.typedText=typedTxt;
								dualRecn.ceiid = $('#candidateExamItemID').val();
						}
						$('#answerdata').val(typedTxt.trim());
						canformsubmit=true;
						applyCls(clsans);	
						if($('#cbReview').is(":checked"))
							{
							forReview();
							}				
					}
					else
					{
						showError($('#SelectMTC_SQ',window.parent.document).val());
						canformsubmit=false;
					}
					
			        break;
			    case "EC":			    
			    case "RWP":
			    case "FQFA":
			    	var typedTxt = $('[id^=optionsAns]').val().trim();
			    	dualRecn.typedText=typedTxt;
			    	dualRecn.ceiid = $('#candidateExamItemID').val();
					if(typedTxt.length == 0)
					{
						showError($('#SelectEC_EW',window.parent.document).val());
						canformsubmit=false;
					}
					else
					{				
						canformsubmit=true;
						applyCls(clsans);
						if($('#cbReview').is(":checked"))
							{
							forReview();
							}	
					}
			    	break;			   
			    case "EW":	
			    	if($('#itype').val() == 'EW')	//Long answer type main question
			    	{
				    	e.preventDefault();	
				    	var answeringMode = $('#answeringMode').val();
				    	var typedTxt = $('[id^=optionsAns]').val();
				    	var alreadyUploaded = $('#savedAnswerFileName').val();
				    	
				    	if(answeringMode === 'Text'){
				    		typedTxt=typedTxt.trim();
					    	if(typedTxt.length == 0) {
								showError($('#SelectEC_EW',window.parent.document).val());
								canformsubmit=false;
								return false;
							}
				    	}	
				    	if(answeringMode === 'File'){
							if((selectedFilesArr == null || selectedFilesArr.length==0) && (alreadyUploaded == null || alreadyUploaded == undefined || alreadyUploaded=="")) 
							{
								showError($('#SelectEC_EW_File',window.parent.document).val());
								canformsubmit=false;
								return false;
							}
				    	}
				    	if(answeringMode === 'Both'){
				    		typedTxt=typedTxt.trim();
				    		if((typedTxt.length == 0) && (selectedFilesArr == null || selectedFilesArr.length==0) 
								&& (alreadyUploaded == null || alreadyUploaded == undefined || alreadyUploaded=="")) 
							{
								showError($('#SelectEW_File_OR_Type',window.parent.document).val());
									canformsubmit=false;
									return false;
							}
				    	}
						
				    	  
				    	dualRecn.typedText=typedTxt;
				    	dualRecn.ceiid = $('#candidateExamItemID').val();
						

						if(answeringMode === 'Audio' || answeringMode === 'Video') {
							
							const now = new Date();
							const timestamp = now.getTime();
							var uplresp 
							if (answeringMode === 'Audio') {
									
							        // Use an async IIFE (Immediately Invoked Function Expression) to handle async/await
							        (async () => {
							            try {
							                uplresp = await saveMedia(selectedFilesArr, 'audio',timestamp);
							               // console.log('Audio upload response:', uplresp);
	
							                // Perform further operations based on the response
							                if (uplresp.includes("uploadStatus=true")) {
							                    // Additional success logic
							                    applyCls(clsans);
							                    if ($('#cbReview').is(":checked")) {
							                        forReview();
							                    }
												//selectedFilesArr.push(recordedAudioBlob);
									            dualRecn.selectedFiles = selectedFilesArr;
							                    dualRecn.timestamp = timestamp;
							                    window.parent.runThis('Save', dualRecn);
												deleteRemovedFileFromServerOnSaveNext();
							                } else {
							                    console.error("Audio upload failed!");
												$('[id^=UploadingprogressDiv]').css('display', 'none');	
							                    showError($('#EW_FileUploadingFailed', window.parent.document).val());
							                }
							            } catch (error) {
							                console.error('Error uploading audio:', error);
							                showError('Audio upload encountered an error.');
							            }
							        })(); // This immediately invokes the async function
							} else if (answeringMode === 'Video') {
							        // Use an async IIFE (Immediately Invoked Function Expression) to handle async/await
							        (async () => {
							            try {
							               uplresp = await saveMedia(selectedFilesArr, 'video',timestamp);
	
							                // Perform further operations based on the response
							                if (uplresp.includes("uploadStatus=true")) {
							                    // Additional success logic
							                    applyCls(clsans);
							                    if ($('#cbReview').is(":checked")) {
							                        forReview();
							                    }
												//selectedFilesArr.push(recordedVideoBlob);
							                    dualRecn.selectedFiles = selectedFilesArr;
							                    dualRecn.timestamp = timestamp;
							                    window.parent.runThis('Save', dualRecn);
												deleteRemovedFileFromServerOnSaveNext();
											
							                } else {
							                    console.error("Video upload failed!");
												$('[id^=UploadingprogressDiv]').css('display', 'none');							
							                    showError($('#EW_FileUploadingFailed', window.parent.document).val());
							                }
							            } catch (error) {
							                console.error('Error uploading video:', error);
							                showError('Video upload encountered an error.');
							            }
							        })(); // This immediately invokes the async function
							}
						
							
						} else if(selectedFilesArr == null || selectedFilesArr.length==0) {
							canformsubmit=true;
							applyCls(clsans);
							if($('#cbReview').is(":checked"))
							{
							forReview();
							}											
							window.parent.runThis('Save',dualRecn);
							
							if(removedFilesArr  != null && removedFilesArr != undefined && removedFilesArr.length != 0){
								deleteRemovedFileFromServerOnSaveNext()
							}
						} else {
							var fileTypeAllowed = validateFileType(selectedFilesArr);
							var fileSizeCheck = validateFileSize(selectedFilesArr);
							var alreadyUploadedCount = 0;
							if(alreadyUploaded != null && !(alreadyUploaded === undefined) && alreadyUploaded != ""){
								alreadyUploadedCount = alreadyUploaded.split(",").length;
							}
							var maxNoOfFilesAllowed = $('#longAnswerMaxNoOfFilesAllowed',window.parent.document).val();
							if ((selectedFilesArr.length + alreadyUploadedCount) > maxNoOfFilesAllowed) {
								showError($('#EW_exceededAllowedLimit',window.parent.document).val());
					   			return false;
					  		}
					  		
							if(!fileTypeAllowed)
							{
								showError($('#EW_FileTypeNotAllowed',window.parent.document).val());
								canformsubmit=false;
								return false;
							}
							else if(!fileSizeCheck)
							{
								showError($('#EW_FileSizeExceed',window.parent.document).val());
								canformsubmit=false;
								return false;
							}
							else{
								const now = new Date();
								const timestamp = now.getTime();
						
            					document.querySelectorAll('.btn-fl-unst').forEach(button => {
                               		 button.disabled = true;
                                 });
									 
								uploadLongAnswerFile(selectedFilesArr, timestamp).done(function(e) {					
									if(e.includes("uploadStatus=true") == true)
									{
										canformsubmit=true;
										applyCls(clsans);
										if($('#cbReview').is(":checked")) {
											forReview();
										}	
										dualRecn.selectedFiles=selectedFilesArr;
										dualRecn.timestamp	= timestamp;
										window.parent.runThis('Save',dualRecn);
										deleteRemovedFileFromServerOnSaveNext();
									}	
									else{	
										$('[id^=UploadingprogressDiv]').css('display', 'none');							
										showError($('#EW_FileUploadingFailed',window.parent.document).val());
										canformsubmit=false;
										document.querySelectorAll('.btn-fl-unst').forEach(button => {
	                                		button.disabled = false;
	                                     });
									}		
									
								})
							}					
							
						}
			    	}	
			    	else //Long answer type sub question of CMPSMQT
			    	{
				    	var typedTxt = $('[id^=optionsAns]').val().trim();
				    	dualRecn.typedText=typedTxt;
				    	dualRecn.ceiid = $('#ceiid').val();
				     	
				    	if($('#itype').val()=='CMPSMQT'){
				    		dualRecn.subItemid =$('#cursubitemID').val();
				    	}
						if(typedTxt.length == 0)
						{
							showError($('#SelectEC_EW',window.parent.document).val());
							canformsubmit=false;
						}
						else
						{				
							canformsubmit=true;
							applyCls(clsans);	
							if($('#cbReview').is(":checked"))
							{
							forReview();
							}
						}
			    	}
			    	newlySelectedFiles.length = 0;			// empty temporary selected file array.	
			    	break;
			    case "WC":
			  		    var typedTxt = $('[id^=optionsAns]').val().trim();
				    	dualRecn.typedText=typedTxt;
				    	dualRecn.ceiid = $('#candidateExamItemID').val();
			    	if($('[id^=optionsAns]').val().trim().length == 0)
					{
						showError($('#SelectOption',window.parent.document).val());
						canformsubmit=false;
					}
					else
					{				
						canformsubmit=true;
						applyCls(clsans);	
						if($('#cbReview').is(":checked"))
							{
							forReview();
							}
					}
			    	break;
			    case "HS":
			    	if($('div.hs_pointer_di').length == 0)
		    		{
			    		showError($('#SelectHS',window.parent.document).val());
						canformsubmit=false;
		    		}
			    	else
		    		{
			    		$('div.hs_pointer_di[data-areafor="NA"]').each(function(i,p)
			    		{
			    			$('div.areaDivs:has(input:hidden[id^="x1_"][value="0"], input:hidden[id^="y1_"][value="0"])').each(function()
			    			{
			    				$(this).find('input:hidden[id^="x1_"]').val($(p).attr('data-x1'));
			    				$(this).find('input:hidden[id^="x2_"]').val($(p).attr('data-x1'));
			    				$(this).find('input:hidden[id^="y1_"]').val($(p).attr('data-y1'));
			    				$(this).find('input:hidden[id^="y2_"]').val($(p).attr('data-y1'));
			    				return false;
			    			})
			    		});
						 dualRecn.hsData = [];

						$('div.hs_pointer_di').each(function () {
							dualRecn.hsData.push({
								x1: $(this).attr('data-x1'),
								y1: $(this).attr('data-y1'),
								x2: $(this).attr('data-x2'),
								y2: $(this).attr('data-y2'),
								areafor: $(this).attr('data-areafor') || "NA"
							});
						});

						dualRecn.ceiid = $('#candidateExamItemID').val();
						//answerObj.dualRecn = dualRecn;

			    		canformsubmit=true;
						applyCls(clsans);
						if($('#cbReview').is(":checked"))
							{
							forReview();
							}
		    		}
			    	break;
			    case "SML":
			    case "RIFORM":
			    	canformsubmit=true;
					applyCls(clsans);
					if($('#cbReview').is(":checked"))
							{
							forReview();
							}
					break;
			    case "PRT":
			    	canformsubmit=true;
					applyCls(clsans);
					if($('#cbReview').is(":checked"))
							{
							forReview();
							}
			    	break;
			    case "NFIB":
			    	var fibAnsCnt=0;
			    	var jsonResult=[];
			    	var seqCount=1;
			    	$('input[id^=optionsAns]').each(function() {
			    	 var blankObject = {
								    blankText: $(this).val().trim(),
								    blankSequence: seqCount++
						 };
						 jsonResult.push(blankObject);
			    	 
					  if ($(this).val().trim() !== '') {
					    fibAnsCnt++;
					  }
					});
					 var jsonString = JSON.stringify(jsonResult);
					 dualRecn.typedText=jsonString;
					 dualRecn.ceiid = $('#candidateExamItemID').val();
					 
			   		if($('input[id^=optionsAns]').length > 0 && fibAnsCnt <= 0)
					{
						showError($('#SelectEC_EW',window.parent.document).val());
						canformsubmit=false;
					}					
			    	else if($('input[id^=optionsAns]').length > 0 && fibAnsCnt > 0)
					{				
						if(e.modal==null && applypartialAns() && $('#palletFwdOnly', window.parent.document).val() == 'false')
						{
							var event = jQuery.Event("click");
							event.target=e.target;
							event.modal='0';

						/*	$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#PartialsolveFIB',window.parent.document).val());
							$('#msgModalLoader',window.parent.document).attr('data-footerbtn2text',$('#stayOnSameQ',window.parent.document).val());
							$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text',$('#ProceedToNextQ',window.parent.document).val());
							$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-red');
							$('#msgModalLoader',window.parent.document).attr('data-footerbtn2class','btn btn-success');
							
						    window.parent.triggerMsgLoader('on',function () {
						        //yes button
								window.parent.triggerMsgLoader('off');				
								$('#Save').trigger(event);
						    },function () {
						    	//no button		   
						    	window.parent.triggerMsgLoader('off');
						    }); */
						    
						     baasmsgs = {
									  [msgprop2.text] : $('#PartialsolveFIB',window.parent.document).val(),
									  [msgprop2.b1txt] : $('#ProceedToNextQ',window.parent.document).val(),
									  [msgprop2.b1c] : "btn btn-danger btn-sm",
									  [msgprop2.b2txt] : $('#stayOnSameQ',window.parent.document).val(),
									  [msgprop2.b2c] : "btn btn-success btn-sm",
									};
								window.parent.triggerMsgLoader('on',baasmsgs,function () {    	
										 //yes button
										window.parent.triggerMsgLoader('off');				
										$('#Save').trigger(event);
										
								    },function () {    	
										//no button		   
							    	window.parent.triggerMsgLoader('off');
								    });
						    
						    return false;
						} 
						else if(e.modal==null && applypartialAns() && ('#palletFwdOnly', window.parent.document).val() == 'true')
						{
							showError($('#SelectOption',window.parent.document).val());
							canformsubmit=false;
						}
						else
						{
							canformsubmit=true;
							applyCls(applypartialAns() ? clsPans : clsans);	
							if($('#cbReview').is(":checked"))
							{
							forReview();
							}
						}
					}
			    	break;
			    case "DD":
			    	canformsubmit=true;
			    	applyCls(applypartialAns() ? clsPans : clsans);
			    	if($('#cbReview').is(":checked"))
							{
							forReview();
							}
			    	break;
			    default:
			    	canformsubmit=false;
			    	console.log('Form submit values not found: ' + $('#itype').val());
			    	e.preventDefault();
			} 
			
			// Helper to format IST timestamp
			function getFormattedIST() {
			  const date = new Date(); // already in local IST
			  const pad = (n) => n.toString().padStart(2, '0');
			  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
			}
		/*	function updateAnswerInDB(ceid, answerObj) {
			  return window.parent.safeOpenDB().then(db => {
				const tx = db.transaction('Answers', 'readwrite');
				const store = tx.objectStore('Answers');
				const getReq = store.get(ceid);

				getReq.onsuccess = () => {
				  const data = getReq.result;
				  if (!data) {
					console.warn("⚠️ No data found for CEID:", ceid);
					return;
				  }

				  const iid = answerObj.iid;
				  const item = data.items.find(i => i.iid === iid);
				  if (item) {
					Object.assign(item, answerObj);
					store.put(data); // ✅ Re-save updated data
					console.log(`✅ Updated answer for iid ${iid}`);
				  } else {
					console.warn(`❌ No item found with iid ${iid}`);
				  }
				};

				getReq.onerror = () => {
				  console.error("❌ Failed to fetch candidate data:", getReq.error);
				};
			  });
			}*/
			
			/*function updateAnswerInDB(ceid, answerObj) {
				  return window.parent.safeOpenDB().then(db => {
					const tx = db.transaction('Answers', 'readwrite');
					const storeDB = tx.objectStore('Answers');
					const getReq = storeDB.get(ceid);

					getReq.onsuccess = () => {
					  const data = getReq.result;
					  if (!data || !Array.isArray(data.sec)) {
						console.warn("⚠️ No section-based data found for CEID:", ceid);
						return;
					  }

					  const iid = answerObj.iid;
					  const sectionID = answerObj.sectionID;

					  // Search in all sections
					  let itemFound = false;
					  data.sec.forEach(section => {
						if (section.sid === sectionID) {
						  const item = section.items.find(i => i.iid === iid);
						  if (item) {
							Object.assign(item, answerObj);
							itemFound = true;
						  }
						}
					  });

					  if (itemFound) {
						storeDB.put(data);  // ✅ Save updated data
						console.log(`✅ Updated answer for iid ${iid} in section ${sectionID}`);
					  } else {
						console.warn(`❌ No item found with iid ${iid} in section ${sectionID}`);
					  }
					};

					getReq.onerror = () => {
					  console.error("❌ Failed to fetch candidate data:", getReq.error);
					};
				  });
				}*/

		function updateAnswerInDB(ceid, answerObj) {
	return window.parent.safeOpenDB().then(db => {
		const tx = db.transaction('Answers', 'readwrite');
		const storeDB = tx.objectStore('Answers');
		const getReq = storeDB.get(ceid);

		getReq.onsuccess = () => {
			const data = getReq.result;
			if (!data || !Array.isArray(data.sec)) {
				console.warn("⚠️ No section-based data found for CEID:", ceid);
				return;
			}

			const targetID = answerObj.iid;
			const sectionID = answerObj.sectionID;
			let itemFound = false;

			data.sec.forEach(section => {
				if (section.sid == sectionID) {
					section.items.forEach(item => {
						if (item.iid == targetID) {

							const wasSyncedBefore = item.sync === true;

							switch (answerObj.itemType) {
								case 'CMPSMQT': {
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									

									const subItem = item.sitems.find(sub => sub.suid == answerObj.subItemid);
									if (subItem) {
										subItem.opt = answerObj.opt || [];
										subItem.is = answerObj.is || 1;
										subItem.dt = answerObj.dt;
										subItem.it =answerObj.subItemTypeofCMPSMQT;
										
										if (answerObj.review !== undefined) {
											item.review = answerObj.review;
										}
										itemFound = true;

										// palette + counter updates
										const subItems = window.parent.store.getSubItemsBySidIid(sectionID, item.iid);
									if (Array.isArray(subItems)) {
											const targetSub = subItems.find(sub => sub.suid == answerObj.subItemid);
											if (targetSub) {
												targetSub.is = 3;
												targetSub.opt = answerObj.opt || [];
												targetSub.dt = answerObj.dt;
												targetSub.it =answerObj.subItemTypeofCMPSMQT;
											
												//targetSub.review=answerObj.review;
											}
											const cntA = [...window.parent.store.map.values()]
												.filter(sub => sub.value.is === 3 && !sub.value.hassubitem).length;
											$('#anscnt', window.parent.document).val(cntA);
											$('#HdrttlAnscount', window.parent.document).text(cntA);

											window.parent.updateCMPSMQTPaletteButtonClasses(subItems);
										}

										const subACnt = subItems.filter(sub => sub.is == 3).length;
										if (subItems.length == subACnt) {
											item.is = 3;
											window.parent.store.getNodeByMain(sectionID, item.sn).value.is = 3;
											applyCls(clsans);
										} else if (subACnt > 0) {
											item.is = 4;
											window.parent.store.getNodeByMain(sectionID, item.sn).value.is = 4;
											applyCls(clsPans);
										}

										// ✅ NEW: mark item unsynced if subitem changed
										if (item.sync === true) {
											item.sync = false;
											console.log(`🔁 Sub-item updated → parent item marked unsynced (CEID=${ceid}, IID=${item.iid})`);
										}
									}
									break;
								}

								case 'MP': {
									item.dt = answerObj.dt;
									item.is = answerObj.is || 0;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									

									if (answerObj.review !== undefined) {
										item.review = answerObj.review;
									}

									const dataItems = (answerObj.dataofCMPS || "").split("|||");
									if (!item.sitems) item.sitems = [];

									dataItems.forEach(entry => {
										const parts = entry.split("_");
										if (parts.length >= 3) {
											const subItemId = parseInt(parts[1]);
											const selectedOpt = parseInt(parts[2]);

											let subItem = item.sitems.find(sub => sub.suid === subItemId);
											if (!subItem) {
												subItem = {
													suid: subItemId,
													is: 3,
													opt: [selectedOpt],
													sn: item.sitems.length + 1
												};
												item.sitems.push(subItem);
											} else {
												subItem.is = 3;
												subItem.opt = [selectedOpt];
												
											}

											// Update in store
											const storeSubItems = window.parent.store.getSubItemsBySidIid(sectionID, item.iid);
											if (Array.isArray(storeSubItems)) {
												const storeSub = storeSubItems.find(sub => sub.suid === subItemId);
												if (storeSub) {
													storeSub.is = 3;
													storeSub.opt = [selectedOpt];
													
												}
											}
										}
									});

									const subItems = window.parent.store.getSubItemsBySidIid(sectionID, item.iid);
									if (Array.isArray(subItems)) {
										const subACnt = subItems.filter(sub => sub.is == 3).length;
										if (subACnt === subItems.length) {
											item.is = 3;
											window.parent.store.getNodeByMain(sectionID, item.sn).value.is = 3;
											applyCls(clsans);
										} else if (subACnt > 0) {
											item.is = 4;
											window.parent.store.getNodeByMain(sectionID, item.sn).value.is = 4;
											applyCls(clsPans);
										}
									}
									itemFound = true;
									break;
								}

								case 'NFIB': {
									item.anstext = answerObj.typedText || '';
									item.is = answerObj.is || 0;
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									
									if (answerObj.review !== undefined) {
										item.review = answerObj.review;
									}
									itemFound = true;

									if (window.parent && window.parent.store) {
										const key = parseInt(item.sn) || 1;
										const node = window.parent.store.getNodeByMain(sectionID, key);
										if (node) {
											node.value.is = item.is;
											node.value.anstext = item.anstext;
											node.value.dt=item.dt;
											node.value.it=item.it;
											
										}
									}
									break;
								}

								case 'MTC':
								case 'SQ': {
									const typed =
										answerObj.typedText ??
										answerObj.dualRecn?.typedText ??
										(Array.isArray(item.opt) ? item.opt.typedText : undefined) ??
										'';

									item.typedText = typed;

									if ('opt' in item &&
										(!Array.isArray(item.opt) ||
											item.opt.length === 0 ||
											item.opt.typedText !== undefined)
									) {
										delete item.opt;
									}

									item.is = answerObj.is ?? 0;
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									

									if (answerObj.review !== undefined) item.review = answerObj.review;

									itemFound = true;

									if (window.parent && window.parent.store) {
										const key = parseInt(item.sn) || 1;
										const node = window.parent.store.getNodeByMain(sectionID, key);
										if (node) {
											node.value.is = item.is;
											node.value.typedText = typed;
											node.value.dt=item.dt;
											node.value.it=item.it;
											if ('opt' in node.value && (!Array.isArray(node.value.opt) || node.value.opt.length === 0))
												delete node.value.opt;
											if ('dualRecn' in node.value) delete node.value.dualRecn;
										}
									}
									break;
								}

								case 'EC': 
								case 'RWP':
								case 'EW':
								case 'FQFA':
								case 'WC':{ 
									item.typedText = answerObj.typedText || '';
									item.is = answerObj.is || 0;
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									
									if (answerObj.review !== undefined) {
										item.review = answerObj.review;
									}
									if ('opt' in item) {
										delete item.opt;
									}
									// note: opt is NOT stored for EC
									itemFound = true;

									if (window.parent && window.parent.store) {
										const key = parseInt(item.sn) || 1;
										const node = window.parent.store.getNodeByMain(sectionID, key);
										if (node) {
											node.value.is = item.is;
											node.value.typedText = item.typedText;
											node.value.dt=item.dt;
											node.value.it=item.it;
											if ('opt' in node.value) delete node.value.opt;
										}
									}
									break;
								}
								case 'HS': {
									item.hsData = answerObj.hsData || []; // array of hotspot objects
									item.is = answerObj.is || 0;
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
									

									if (answerObj.review !== undefined) {
										item.review = answerObj.review;
									}

									itemFound = true;

									if (window.parent && window.parent.store) {
										const key = parseInt(item.sn) || 1;
										const node = window.parent.store.getNodeByMain(sectionID, key);
										if (node) {
											node.value.is = item.is;
											node.value.hsData = item.hsData;
											node.value.dt = item.dt;
											node.value.it=item.it;
										}
									}
									break;
								}

								default: {
									if (answerObj.itemType !== 'MP') {
										item.opt = answerObj.opt || [];
									}
									item.is = answerObj.is || 0;
									item.dt = answerObj.dt;
									item.it=answerObj.itemType;
									item.ibgid=answerObj.itemBankGroupID;
									item.dl=answerObj.difficultyLevel;
								
									if (answerObj.review !== undefined) {
										item.review = answerObj.review;
									}
									itemFound = true;

									if (window.parent && window.parent.store) {
										const key = parseInt(item.sn) || 1;
										const node = window.parent.store.getNodeByMain(sectionID, key);
										if (node) node.value.is = item.is;
										node.value.dt=item.dt;
										node.value.opt = item.opt || [];
										node.value.it=item.it;
									}
									break;
								}
							}
							// ✅ After update — mark for re-sync if previously synced
							if (wasSyncedBefore) {
								item.sync = false; // needs re-sync
								console.log(` Item updated again → marked unsynced for CEID=${ceid}, IID=${targetID}`);
							}
						}
					});
				}
			});

			/*if (itemFound) {
				storeDB.put(data);
				console.log(` Updated ID ${targetID} in section ${sectionID} (DB & store)`);
			} else {
				console.warn(` No question or subquestion found with ID ${targetID}`);
			}*/
			if (itemFound) {
			storeDB.put(data);
			console.log(` Updated ID ${targetID} in section ${sectionID} (DB & store)`);

			// ✅ NEW LINE: Update Backup Too
			//window.backupAPI.save(ceid, data);
			console.log("💾 Backup JSON updated.");
			} else {
			console.warn(` No question or subquestion found with ID ${targetID}`);
			}

		};

		getReq.onerror = () => {
			console.error(" DB fetch failed:", getReq.error);
		};
	});
}



		
		if(canformsubmit){

			$('#error',window.parent.document).hide();
			$('#error',window.parent.document).text('');
	
			const rawItemType = $('#itype').val();
			const isCMPSMQT = rawItemType === 'CMPSMQT';

			const subItemType = $('#subitype').val();
			//const itemID = isCMPSMQT ? $('#cursubitemID').val() : $('#fkItemID').val();
			const itemID = $('#fkItemID').val();

			// Add common fields
			//dualRecn.timestamp = getFormattedIST();
			dualRecn.dt = getFormattedIST();
			
			//dualRecn.username = sessionStorage.getItem('username') || 'anonymous_user';
			dualRecn.itemBankGroupID= $('#itemBankGroupID').val();
			dualRecn.difficultyLevel= $('#difficultyLevel').val();

			// Clean any previous values
			//dualRecn.itemType=rawItemType;
			//delete dualRecn.subItemTypeofCMPSMQT;	
			

			// Store proper item type values
			if (isCMPSMQT) {
			  dualRecn.itemType = 'CMPSMQT';
			  dualRecn.subItemTypeofCMPSMQT = subItemType;
			} else {
			  dualRecn.itemType = rawItemType;
			}
			
			delete dualRecn.ceiid;
			// Save in global store
			if (!window.parent.answerStore) window.parent.answerStore = {};
			window.parent.answerStore[itemID] = dualRecn;
			
			dualRecn.iid = parseInt(itemID); // Ensure it's numeric
			dualRecn.is=3;
			
			dualRecn.sectionID = parseInt($('a[id^=secNM][data-active=1]', window.parent.document).data('id'), 10);
			const targetCeid = parseInt(sessionStorage.getItem("ceid"), 10);
			
			var isMarkedForReview = $('#cbReview').is(':checked') ? 1 : 0;
			dualRecn.review = isMarkedForReview;

			updateAnswerInDB(targetCeid, dualRecn);
			
			let itemSqNo = $('#lnk'+itemID,window.parent.document).text();		
			
			if($('#itype').val() == 'CMPSMQT' && canformsubmit && ($('[id^=Sublnk][data-status=ans]').length + 1)  != $('[id^=Sublnk]').length)
			{
				applyCls(clsPans);
			}
			
			if (canformsubmit && $('input[name="confidenceLevel"]').length > 0 && $('input[name="confidenceLevel"]:checked').length <= 0)
			{
				showError($('#SelectConfLevel',window.parent.document).val());
				canformsubmit=false;
			}
			else if (canformsubmit && $('input[name="confidenceLevel"]').length > 0 && $('input[name="confidenceLevel"]:checked').length > 0)
			{
				applyCls(clsans);
				if($('#cbReview').is(":checked"))
							{
							forReview();
							}
				canformsubmit=true;
			}
			
			if(canformsubmit && $('#itype').val() != 'EW' && $('#itype').val() != 'CMPSMQT'){			
				window.parent.runThis('Save',dualRecn);	
			} else if($('#itype').val() == 'CMPSMQT'){
				if (isOfflineMode && $('#itype').val() == 'CMPSMQT') {
					if (!isResetClik) {
						const allLinks = $('a[id^=Sublnk]');
						const currentLink = allLinks.filter('.current');
						const currentIndex = allLinks.index(currentLink);

						if (currentIndex >= 0 && currentIndex < allLinks.length - 1) {
							const nxtel = allLinks.eq(currentIndex + 1);

							$('#cursubitemID').val(nxtel.data('subqid'));

							// Mark next sub-question as current
							allLinks.removeClass('current');
							nxtel.addClass('current');

							const nextFileName = nxtel.attr('data-offlinefile');
							console.log("su----");
							// Load next sub-question (asynchronously)
							loadSubQuestion(nextFileName, nxtel[0], function () {
								restorePreviousAnswerFromDB();
							});

							console.log("▶️ Navigated to next sub-question in offline mode:", nextFileName);

							// ❌ Prevent form submission — stay within offline subquestions
							//e.preventDefault();
							//return false;
							// No next subquestion — optionally allow form submission if required
							console.warn("🟡 No more sub-questions to navigate.");
							e.preventDefault(); // Still prevent submission by default
								return false;
						}else{
							// No next subquestion — optionally allow form submission if required
						//	console.warn("🟡 No more sub-questions to navigate.");
						//	e.preventDefault(); // Still prevent submission by default
							window.parent.runThis('Save',dualRecn);	
						//	return false;
						}

						
					}

					// If reset clicked, allow fallback
					return true;
				}
			}
			}
		}
				
	});
	
	$('#frmQues').on('submit', function (e) {
		const isCMPSMQT = $('#itype').val() === 'CMPSMQT';

		// 🔵 ONLINE MODE or non-CMPSMQT question type
		if (!isResetClik && isCMPSMQT) {
			const nxtel = $('a[id^=Sublnk].current').next('a[id^=Sublnk]');
			if (nxtel.length > 0) {
				$('#cursubitemID').val(nxtel.data('subqid'));
			} else {
				$('#Save').attr('name', 'Save');
				$('#Skip').attr('name', 'Skip');
			}
		}

		// ✅ Below: Final check to control form submission
		if (!canformsubmit) {
			canformsubmit = true;
			return false;
		} else if (submit == 0) {
			submit = 1;
			return true;
		} else if (submit == 1 && $('#itype').val() === 'PRT') {
			return true;
		} else {
			return false;
		}
	});

	$('a[id^=silnk]').on('click',function(e){
    	e.preventDefault();
    	$('.cmpsqdiv').scrollTo( $('#sidiv' +$('#viewLang option:selected').val() + $(this).data('item')), 500 );
    });
    // confidence level selection
    $('input[name="confidenceLevel"]').on('click',function() {
  	  $(this).prop("checked",true);
  	  $('input[name="confidenceLevel"]').parent().removeClass('selected');
  	  $(this).parent().addClass('selected');
    });   
	    
	$('#chkpwd').on('click', function (e) {
	    e.preventDefault(); // Prevent form submission by default
	
	    if ($('#takepwd').val().trim() === '') {
	        // Show error message if the password field is blank
	        $('#askPwdModalErrMsg').text('Supervisor password cannot be blank.');
	        $('#askPwdModalErrMsg').show();
	    } else {
	        // Hide input fields and buttons during the AJAX call
	        $('#takepwd').hide();
	        $('#chkpwd').hide();
	        $('#cancelpwd').hide();
	
	        $.ajax({
	            url: '../commonExam/hiddenOperation',
	            type: 'GET',
	            data: { supwd: $('#takepwd').val().trim() },
	            success: function (data) {
	                // Extract response value assuming it's in #data element
	                //console.log('Server response:', data); // Debug log
	                var tempDiv = $('<div>').html(data);
	                var response = tempDiv.find('#data').val();
	                //console.log('Extracted response value:', response); // Debug log
                
	                if (response === "200") {
	                    // Supervisor password is correct
	                    isplayallowed = true;
	                    $("#askPwdsModal").modal('hide');
	                    $('#takepwd').val('');
	                    $('#waitforprocess').hide();
	                    
			                /*$('.vjs-play-control').hide();
		                    mpc++;
					        sendPlayCountUpdate(mpc, ceiidForMpc);
					        const title = $('.mediaplayer').data('mediatitle');
					        $('.title-text').html(title + ' Number of times media played: ' + mpc);
				        
				        	isplaying = true;*/
        
	                    
	                } else if (response === "404") {
	                    // Supervisor password is incorrect
	                    isplayallowed = false;
	                    $('#askPwdModalErrMsg').text('Supervisor Password is incorrect');
	                    $('#askPwdModalErrMsg').show();
	                } else {
	                    // Error while checking supervisor password
	                    isplayallowed = false;
	                    $('#askPwdModalErrMsg').text('Error while checking supervisor password.');
	                    $('#askPwdModalErrMsg').show();
	                }
	            },
	            error: function () {
	                // Error occurred in AJAX request
	                isplayallowed = false;
	                $('#askPwdModalErrMsg').text('Error occurred while communicating with the server.');
	                $('#askPwdModalErrMsg').show();
	            },
	            complete: function () {
	                // Show input fields and buttons after AJAX call completes
	                $('#takepwd').show();
	                $('#chkpwd').show();
	                $('#cancelpwd').show();
	            }
	        });
	    }
	});
	
	$('.askPwdsModalClose').on('click', function (e) {
		e.preventDefault();
		
	    isplayallowed = false; // Reset play allowed flag
	    $("#askPwdsModal").modal('hide');
	    $('#takepwd').val('');
	});
	
    $('.prtbtn').on('click',function(e) {	
    	e.preventDefault();
			if(e.which != 2 && !$(this).hasClass("disabled")){			
				if(navigator.userAgent.search('MOSB') >= 0){
					window.location.href=$(this).data("lnk");		
		 		}else {		 			 			
		 			window.parent.triggerExamClientModalIfrm();		 
		 		}
			}
		});
    //check all questions in current section are in answered mode or not; if yes show modal
    if($('a[id^=secNM][data-active=1]',window.parent.document).data('restrict')==false && $('a[id^=lnk][data-status=ans][data-section='+ $('a[id^=secNM][data-active=1]',window.parent.document).data('id') + ']',window.parent.document).length == $('a[id^=lnk][data-section='+ $('a[id^=secNM][data-active=1]',window.parent.document).data('id') + ']',window.parent.document).length)
	{		
		/*$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#SectionCmplt',window.parent.document).val());
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text',"OK");
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-success');
		
	    window.parent.triggerMsgLoader('on',function () {
	        //yes button
			window.parent.triggerMsgLoader('off');
	    });*/
	    baasmsgs = {
			  [msgprop2.text] : $('#SectionCmplt',window.parent.document).val(),
			  [msgprop2.b1txt] : "OK",
			  [msgprop2.b1c] : "btn btn-success btn-sm",
			};
			window.parent.triggerMsgLoader('on',baasmsgs,function () {    	
				 //yes button
				window.parent.triggerMsgLoader('off');				
		    });
	    
	}
    
    $('#RecordAnswer').on('click',function(e){
    	e.preventDefault();    	
    	if(navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined"){
    		var hidRecordedFileName=$('#hidRecordedFileName',window.parent.document).val()+"_"+$('#curitemID').val();
    		js.showRIFORMRecordingWindow(false,hidRecordedFileName ,parseInt($('#hidAnsDuration').val()),$('#hidAnsMode').val(),"RIFORM");
    		
    	}
    }); 
  //for group exam purpose    
    $('.recordbtn').on('click',function(e){
    	e.preventDefault();
    	if(navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined"){
    		var hidRecordedFileName=$('#hidRecordedFileName'+ $(this).data('candid'),window.parent.document).val()+"_"+$(this).data('itemid');
    		js.showRIFORMRecordingWindow(false,hidRecordedFileName ,parseInt($(this).data('ansduration')),$(this).data('ansmode'),"ChatWindow");
    		curRecording = $(this);
    		if(($('div.box').length * q.length) == chatcnt)
    		{
    			$('#ratepeer').prop('disabled', false);
    		}
    	}
    }); 
    $('.playbtn').on('click',function(e){
    	e.preventDefault();
    	window.parent.Player($(this).data('filename'));
    	window.parent.$('#playCandVdoModal').modal('show');
    	
    }); 
    $('#ratepeer').on('click',function(e){
    	e.preventDefault();
    	window.parent.$('#ratepeer').modal('show');    	
    }); 
    $('#longtextanswer > #optionsAns').trigger( "focus" );//focus();
    if($('#longtextanswer > #optionsAns').length > 0 && $('#longtextanswer > #optionsAns').val().length > 0 && $('#charCount').length > 0)
	{    	 
    	$('#charCount').text($('#longtextanswer > #optionsAns').val().match(/\S+/g).length);
	}
    $('#longtextanswer > #optionsAns').on('keyup',function(e){
        if (Number($(this).attr('maxlength') - $(this).val().length) == 0) {
        	showError($('#inputLimit',window.parent.document).val());
        }
        else {
        	$('#error',window.parent.document).css('display','none');
            $('#charCount').text(this.value.match(/\S+/g).length);
        }
    });
    $('#hs_img, area').on('click',function(event) {
    	if($('#AllowAnswerUpdate',window.parent.document).val()=='false' && $('#mode').val()!='off') {
    		event.preventDefault();
    		return false;
    	}
    	if($('div.hs_pointer_di').length < $('area').length)
    	{    	
	        let di = document.createElement('div');
	        let im = document.createElement('img');
	        let cim = document.createElement('a');
	        $(di).addClass("hs_pointer_di");
	        $(im).addClass("hs_pointer");
	        $(cim).addClass("close_hs_pointer_di");
	        $(cim).attr('title','remove');
	        $(im).attr('src','images/hs_pointer.png')
	        $(di).css("left",Math.round(event.pageX - $('#hs_img').offset().left) - 21);
	        $(di).css("top",Math.round(event.pageY - $('#hs_img').offset().top) - 5);
	        $(di).css("position",'absolute');
	        $(di).attr("data-x1",Math.round(event.pageX - $('#hs_img').offset().left ));
	        $(di).attr("data-y1",Math.round(event.pageY - $('#hs_img').offset().top ));
	        $(di).attr("data-areafor",$(event.target).is('area') ? $(event.target).attr('class') : 'NA');
	        $(di).append(cim);
	        $(di).append(im);
	        
	        $('#hs_img').after(di);
	        if($(event.target).is('area'))
        	{
	        	$('#optionsAns'+$(this).attr('class')).prop('checked',true);
	        	$('#x1_'+$(this).attr('class')).val($(di).attr("data-x1"));
	            $('#x2_'+$(this).attr('class')).val($(di).attr("data-x1"));
	            $('#y1_'+$(this).attr('class')).val($(di).attr("data-y1"));
	            $('#y2_'+$(this).attr('class')).val($(di).attr("data-y1"));
        	}	        
    	}
    	else
		{
    		showError("Only " + $('area').length + " point(s) are allowed to select.");
		}
    });
    
    $(document).on('click','.close_hs_pointer_di',function(){
    	//if($('#optionsAns'+$(this).parent().attr('data-areafor')) != 'NA' )
    	//{
	    	$('#optionsAns'+$(this).parent().attr('data-areafor')).prop('checked',false);
	    	$('#x1_'+$(this).parent().attr('data-areafor')).val(0);
	        $('#x2_'+$(this).parent().attr('data-areafor')).val(0);
	        $('#y1_'+$(this).parent().attr('data-areafor')).val(0);
	        $('#y2_'+$(this).parent().attr('data-areafor')).val(0);
    	//}
        $(this).parent().remove();
    });
	allOKStartTimer();
});
function resetAnswerInDB(ceid, sectionID, itemID, subItemID = null) {
	return window.parent.safeOpenDB().then(db => {
		const tx = db.transaction('Answers', 'readwrite');
		const storeDB = tx.objectStore('Answers');
		const getReq = storeDB.get(ceid);

		getReq.onsuccess = () => {
			const data = getReq.result;
			if (!data || !Array.isArray(data.sec)) {
				console.warn("⚠️ No section-based data found for CEID:", ceid);
				return;
			}

			let touched = false;

			for (const section of data.sec) {
				if (section.sid != sectionID) continue;
				if (!Array.isArray(section.items)) break;

				for (const item of section.items) {
					if (item.iid != itemID) continue;

					// Helper: clear a subitem's answer fields
					const clearSub = (sub) => {
						delete sub.opt;
						delete sub.anstext;
						delete sub.typedText;
						delete sub.dt;
						sub.is = 1;
					};

					// Helper: does subitem still have any answer?
					const isSubAnswered = (sub) =>
						(sub.is !== 1 && sub.is !== "1") ||
						(Array.isArray(sub.opt) && sub.opt.length > 0) ||
						(!!sub.anstext && String(sub.anstext).trim() !== "") ||
						(!!sub.typedText && String(sub.typedText).trim() !== "");

					// Helper: clear main item fields
					const clearMain = () => {
						delete item.opt;
						delete item.anstext;
						delete item.typedText;
						delete item.hsData;
						delete item.dt;
						item.review = 0;
						item.is = 1;
					};

					// Sync helpers for in-memory store node
					const node = window.parent.store?.getNodeByMain(sectionID, item.sn);
					const subItems = window.parent.store?.getSubItemsBySidIid(sectionID, item.iid) || [];

					const syncClearSubNode = (sid) => {
						// 1. clear in node.value.sitems (if exists)
						if (node?.value?.sitems) {
							const nsub = node.value.sitems.find(s => s.suid == sid || s.iid == sid);
							if (nsub) {
								delete nsub.opt;
								delete nsub.anstext;
								delete nsub.typedText;
								delete nsub.dt;
								nsub.is = 1;
							}
						}
						// 2. also clear in store subitems (flattened list)
						const flatSub = subItems.find(s => s.suid == sid || s.iid == sid);
						if (flatSub) {
							delete flatSub.opt;
							delete flatSub.anstext;
							delete flatSub.typedText;
							delete flatSub.dt;
							flatSub.is = 1;
						}
					};

					const syncClearMainNode = () => {
						if (node) {
							node.value.is = 1;
							delete node.value.opt;
							delete node.value.anstext;
							delete node.value.typedText;
							delete node.value.hsData;
							delete node.value.dt;
							node.value.review = 0;
						}
					};

					// --- Reset logic ---
					// Cases handled here:
					// 1. If a subItemID is provided → reset only that subitem.
					//    - If all subitems get cleared → main item becomes unanswered (is = 0).
					//    - If some subitems answered and some not → main item marked partially answered (is = 4).
					//    - If all subitems still answered after reset → main stays fully answered (is = 3).
					// 2. If no subItemID provided → reset the whole main item (and its subitems if any).
					//    - Main item becomes unanswered (is = 0).
					//    - All subitems (if present) also cleared.
					if (subItemID && Array.isArray(item.sitems) && item.sitems.length) {
						// Reset only the targeted subitem
						const target = item.sitems.find(s => s.suid == subItemID || s.iid == subItemID);
						if (target) {
							clearSub(target);
							syncClearSubNode(target.suid ?? target.iid);
							touched = true;
							console.log(`🗑 Reset subitem ${subItemID} of item ${itemID}`);
						}

						// Count how many subitems are still answered
						const answeredSubs = item.sitems.filter(isSubAnswered).length;

						if (answeredSubs === 0) {
							// If no subitems answered → main becomes unanswered
							clearMain();
							syncClearMainNode();
							console.log(`🗑 All subitems cleared → main item ${itemID} marked unanswered`);
						} else if (answeredSubs > 0 && answeredSubs < item.sitems.length) {
							// If partially answered → mark main as 4
							item.is = 4;
							if (node) node.value.is = 4;
							console.log(`🔄 Main item ${itemID} marked partially answered (is=4)`);
						} else {
							// If all still answered → keep main answered (3)
							item.is = 3;
							if (node) node.value.is = 3;
							console.log(`✅ Main item ${itemID} remains fully answered (is=3)`);
						}
					} else {
						// Reset the whole item (and all its subitems)
						clearMain();
						if (Array.isArray(item.sitems)) {
							for (const sub of item.sitems) clearSub(sub);
						}
						if (node?.value?.sitems) {
							for (const nsub of node.value.sitems) {
								delete nsub.opt;
								delete nsub.anstext;
								delete nsub.typedText;
								delete nsub.dt;
								nsub.is = 1;
							}
						}
						syncClearMainNode();
						touched = true;
						console.log(`🗑 Reset main item ${itemID} (and all subitems)`);
					}
				}
			}

			if (touched) {
				storeDB.put(data);
			} else {
				console.warn(`⚠️ Nothing reset for item ${itemID} / subitem ${subItemID ?? "-"}`);
			}
		};

		getReq.onerror = () => {
			console.error("❌ DB fetch failed:", getReq.error);
		};
	});
}




function restorePreviousAnswerFromDB() {
  return new Promise((resolve, reject) => {
    const rawItemType = $('#itype').val();
    const isCMPSMQT = rawItemType === 'CMPSMQT';
    const isMP = rawItemType === 'MP';

    const itemID = isCMPSMQT
      ? parseInt($('#cursubitemID').val(), 10)
      : parseInt($('#fkItemID').val(), 10);

    const ceid = parseInt(sessionStorage.getItem("ceid"), 10);
    const curitemID = $('#curitemID').val();
    const parentItemNoDiv = $('#lnk' + curitemID, window.parent.document);

    const DB_NAME = 'ExamDB';
    const STORE_NAME = 'Answers';

    const request = indexedDB.open(DB_NAME);

    request.onsuccess = function () {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        console.warn(`Store '${STORE_NAME}' not found.`);
        resolve(false);
        return;
      }

      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(ceid);

      getReq.onsuccess = function () {
        const data = getReq.result;
        if (!data || !Array.isArray(data.sec)) {
          console.warn("No section-based data found for CEID:", ceid);
          resolve(false);
          return;
        }

        let itemObj = null;
        for (const section of data.sec) {
          for (const item of section.items) {
            if (item.iid === itemID) {
              itemObj = item;
              break;
            } else if (Array.isArray(item.sitems)) {
              const foundSub = item.sitems.find(sub => sub.suid === itemID);
              if (foundSub) {
                itemObj = foundSub;
                break;
              }
            }
          }
          if (itemObj) break;
        }

        if (!itemObj) {
          console.log("No saved answer found for ID:", itemID);
          resolve(false);
          return;
        }

        // Restore Mark for Review
        if (itemObj.review !== undefined) {
          const isReview = itemObj.review === 1;
          $('#cbReview').prop('checked', isReview);
          if (isReview) parentItemNoDiv.addClass('forreview');
          else parentItemNoDiv.removeClass('forreview');
        }

		  // Restore typedText answers for EC/RWP/EW/FQFA/WC
        if (['EC', 'RWP', 'EW', 'FQFA'].includes(rawItemType)) {
          if (itemObj.typedText !== undefined && itemObj.typedText !== null) {
            const typedTxt = itemObj.typedText;
            $('[id^=optionsAns]').val(typedTxt); // fills input/textarea
            $("#answerdata").val(typedTxt); // optional hidden field sync
          }
          resolve(true);
          return;
        }

		// Special handling for WC (Word Cloud)
	if (rawItemType === 'WC') {
		if (itemObj.typedText && typeof itemObj.typedText === "string") {

			// Sync hidden fields
			$("#optionsAns").val(itemObj.typedText);
			$("#answerdata").val(itemObj.typedText);

			// Clear old highlights
			$("#wcDiv > span.wc-selectedAnswer").each(function () {
				$(this).css({
					color: $(this).css('background-color'),
					'background-color': 'rgb(255,255,255)'
				}).removeClass('wc-selectedAnswer');
			});

			// Delay to ensure jQCloud has rendered
			setTimeout(() => {
				// Find the saved word span (case-insensitive + trimmed)
				let $word = $(`#wcDiv > span`).filter(function () {
					return $(this).text().trim().toLowerCase() === itemObj.typedText.trim().toLowerCase();
				}).first();

				if ($word.length) {
					$word.css({
						'background-color': $word.css('color'),
						color: 'rgb(255,255,255)'
					}).addClass('wc-selectedAnswer');
				}
			}, 300); // small delay to let the cloud render
		}

		resolve(true);
		return;
	}




		// Restore HS pointers
	if (rawItemType === 'HS' && Array.isArray(itemObj.hsData)) {
		const hsArray = itemObj.hsData;

		// Remove old pointers
		$('div.hs_pointer_di').remove();

		hsArray.forEach(p => {
			let di = document.createElement('div');
			let im = document.createElement('img');
			let cim = document.createElement('a');

			$(di).addClass("hs_pointer_di");
			$(im).addClass("hs_pointer");
			$(cim).addClass("close_hs_pointer_di");
			$(cim).attr('title','remove');
			$(im).attr('src','/images/hs_pointer.png');

			// Set position
			$(di).css({
				left: parseInt(p.x1) - 20,
				top: parseInt(p.y1) - 6,
				position: 'absolute'
			});

			// Set data attributes
			$(di).attr("data-x1", p.x1);
			$(di).attr("data-y1", p.y1);
			$(di).attr("data-x2", p.x2);
			$(di).attr("data-y2", p.y2);
			$(di).attr("data-areafor", p.areafor || "NA");

			// Append image and close button
			$(di).append(cim);
			$(di).append(im);

			$('#hs_img').after(di);
		});

		// Remove close button if answer update not allowed
		if($('#AllowAnswerUpdate', window.parent.document).val() === 'false' && $('#mode').val() !== 'off') {
			$('a.close_hs_pointer_di').remove();
		}

		// Update dualRecn object in memory (if needed)
		dualRecn.hsData = hsArray;
		dualRecn.ceiid = $('#candidateExamItemID').val();

		resolve(true);
		return;
	}



        // Restore MTC / SQ typed text
		var answerdata = $("#answerdata").val() || "";
		if ((rawItemType === 'MTC' || rawItemType === 'SQ') && itemObj.typedText) {
			const typedTextValue = itemObj.typedText.trim();

			// If SQ + IMAGE sequencing
			if (rawItemType === 'SQ' && $('#sequencingType').val() === 'IMAGE') {
				const seqArr = typedTextValue.split(",");
				seqArr.forEach((col, i) => {
					col = col.trim();
					if (col) {
						// find opt with matching column attribute
						const $opt = $("#ans > div > div[id^=opt][column='" + col + "']");
						if ($opt.length) {
							$("#div" + i).append($opt);  // put image option back in correct div
						}
					}
				});
				// still update hidden field for consistency
				$("#answerdata").val(typedTextValue);

			} else {
				// MTC or SQ text mode
				let typedArray = typedTextValue.includes(",")
					? typedTextValue.split(",")
					: typedTextValue.split(/\s+/);

				answerdata = answerdata.length > 0
					? answerdata + " " + typedArray.join(" ")
					: typedArray.join(" ");

				$("#answerdata").val(answerdata);
			}

			//rawItemType === 'MTC' ? mtcLoad() : sqLoad();
			console.log("Answer restored: " + $("#answerdata").val());
		}


        // Restore MP dropdowns
        if (isMP && Array.isArray(itemObj.sitems)) {
          itemObj.sitems.forEach(sub => {
            const subID = sub.ceid || sub.suid || '';
            const optArr = sub.opt || [];
            if (subID && optArr.length > 0) {
              const selectedOption = optArr[0];
              const $dropdown = $(`select[data-mpiid="${subID}"]`);
              if ($dropdown.length) {
                $dropdown.val(selectedOption).trigger('change');
              }
            }
          });
          resolve(true);
          return;
        }

        // Restore NFIB answers
        if ($('#itype').val() === 'NFIB' && itemObj.anstext) {
          try {
            const blanks = JSON.parse(itemObj.anstext);
            blanks.forEach(blank => {
              const $input = $(`#optionsAns${blank.blankSequence}`);
              if ($input.length) {
                $input.val(blank.blankText);
              }
            });
          } catch (e) {
            console.error("Error parsing NFIB typedText JSON:", e);
          }
        }

        // Restore Radio/Checkbox
        const answerArray = itemObj.options || itemObj.opt;
        if (Array.isArray(answerArray)) {
          answerArray.forEach(optID => {
            const $input = $(`input[type=radio][value="${optID}"], input[type=checkbox][value="${optID}"]`);
            if ($input.length) {
              $input.prop('checked', true);
            }
          });
        }

        resolve(true); // Finished
      };

      getReq.onerror = function () {
        console.error("Error while fetching data:", getReq.error);
        reject(getReq.error);
      };
    };

    request.onerror = function () {
      console.error("Error opening IndexedDB:", request.error);
      reject(request.error);
    };
  });
}



function applypartialAns()
{
	var partialAns=false;
	
	$('div[id^=sidiv' +$('#viewLang option:selected').val()+']').each(function(){
		
		if($(this).find('input[id^=optionsAns]:checked').length <= 0)
		{			
			partialAns = true;			
			return false;			
		}
		
	});
	
	//START
	//This code added for select box of match the pair
	$('tr[id^=sidiv' +$('#viewLang option:selected').val()+']').each(function(){
		if($(this).find('option[id^=selOpt]:selected').length <= 0){			
			partialAns = true;
			return false;
		}
	});
	//END
	
	if($('#itype').val()==='NFIB') {
		$('input[id^=optionsAns]').each(function() {
		  if ($(this).val().trim() === '') {
		    partialAns = true;
		   return false;
		  }
		});
	}
	
	return partialAns;
}

function chkIfPartial()
{
	if(parseInt($('#lnk' + $('#curitemID').val(),window.parent.document).data('subcnt')) > 0)
	{
		
	}
}

function waitForIsAllowed() {
    return 
}


function sendPlayCountUpdate(mpc, ceiidForMpc) {
        $.ajax('../commonExam/hidMPC/' + mpc + '/' + ceiidForMpc, {
            dataType: 'json',
            success: function (data, status, xhr) {
            	console.log('Play count updated successfully. -' + status);
            },
            error: function (jqXhr, textStatus, errorMessage) {
                console.error('Error in play count update process: ' + errorMessage);
            }
        });
    }

function playerForMMAudio(player) {

    const title = $('.mediaplayer').data('mediatitle');
    const mediaRepeatCount = parseInt($('#mediaRepeatCount', window.parent.document).val());
	
    function playAndIncrementPlayCount() {
        mpc++;
        sendPlayCountUpdate(mpc, ceiidForMpc);
        $('.title-text').html(title + ' Number of times media played: ' + mpc);
    }

    $('.askPwdsModalClose').on('click', function (e) {
        e.preventDefault();
        isplayallowed = false; // Reset play allowed flag
        isplaying = false; // Reset playing flag if necessary
        player.pause(); // Pause the player
        player.currentTime(0); // Optionally reset the playback position to the beginning
    });

    player.on('play', function (e) {
			e.preventDefault();
        	if (mpc >= mediaRepeatCount) /* (player.currentTime() == 0) && */	{ 
				if(isplayallowed===false && isplaying===false){
					player.pause();
	                player.currentTime(0);
	                isplaying = false;
	                isplayallowed = false;
	                $("#askPwdsModal").modal('show');
	                $('.title-text').html(title + ' Number of times media played: ' + mpc);
	                $('#askPwdModalErrMsg').text('');
	                $('#askPwdModalErrMsg').hide();
	                $('#waitforprocess').hide();
               	 	setInterval( function() {mediaInterval(player);}, 500);
				}
        	} else if (mediaRepeatCount === 0 || mpc < mediaRepeatCount) {
                $('.vjs-play-control').hide();
                playAndIncrementPlayCount();
                player.play();
                isplaying = true;
        	} else {
            	//player.play();
        	}
    });

    player.on('ended', function () {
        $('.vjs-play-control').show();
        $('.title-text').html(title + ' Number of times media played: ' + mpc);
        isplaying = false;
    });
}

function mediaInterval(mpl){
	if (isplayallowed === true)	{
		const title = $('.mediaplayer').data('mediatitle');
		$('.vjs-play-control').hide();
		mpc++;
		sendPlayCountUpdate(mpc, ceiidForMpc);
		$('.title-text').html(title + ' Number of times media played: ' + mpc);
		
		mpl.play();      
		isplaying = true;
		isplayallowed = false;
		clearInterval(mediaInterval);
    }
}


/*
function showQuesDiv(langDiv)
{	
	//if($('#mode').val() === "update")
	//{		
		$('input[id^=optionsAns]:checked').each(function(){
			$(this).prop('checked', false);
			if($('#'+$(langDiv).val()).find('input.'+$(this).attr('class')).not(':checked'))
			{
				$('#'+$(langDiv).val()).find('input.'+$(this).attr('class')).prop('checked', true);
			}
		});
		
		//START
	    //This code added for Match the pair
		//as match the pair has select box
		$('select option[id^=selOpt]:selected').each(function(){
			$(this).prop('selected', false);
			if($('#'+$(langDiv).val()).find("select option[id="+ $(this).attr('id') +"]").not(':selected'))
			{
				$('#'+$(langDiv).val()).find("select option[id="+ $(this).attr('id') +"]").prop('selected', true);
			}
		});
		//END
		
	//}
	
	if($('#itype').val() === 'CMPS' || $('#itype').val() === 'MM')
	{
		$('.cmpsqdiv').scrollTo( $('div[id^=sidiv'+ $(langDiv).val() +']:first'),1);
	}	
	$('[id^="'+$(langDiv).val()+'"]').show();		

	if($('#itype').val() === 'MM')
	{
		var pevnt = jQuery.Event('initPlayer');	
		pevnt.play = function(){
			$(this).jPlayer("pauseOthers", 0);
			if(($('#mediaRepeatCount',window.parent.document).val()==0 || mpc<parseInt($('#mediaRepeatCount',window.parent.document).val())))
			{
				$('.jp-play').hide();		
				mpc++;			
				$('.jp-title').html($(this).parents('div[id^=MMplayer_]').data('mediatitle') + 'Number of times media played: '+ mpc);
				$.ajax('../commonExam/hidMPC/'+mpc+'/'+candidateExamItemID, 
				{
				    dataType: 'json',
				    success: function (data,status,xhr) 
					{
				    },
				    error: function (jqXhr, textStatus, errorMessage) 
					{ 
						console.error('Error in time sync');
				    }
				});	
				isplaying=1;
			}
			else if((!isplayallowed && $('#mediaRepeatCount',window.parent.document).val()>0 && mpc>=parseInt($('#mediaRepeatCount',window.parent.document).val())))
			{
	    		$(this).jPlayer("pause",0);    		
				$("#askPwdsModal").modal({ backdrop: 'static', keyboard: false });
				$('#askPwdModalErrMsg').text('');
				$('#askPwdModalErrMsg').hide();
				$('#waitforprocess').hide();
			}
			else if(isplayallowed)
			{
				$('.jp-play').hide();		
				mpc++;			
				$('.jp-title').html($(this).parents('div[id^=MMplayer_]').data('mediatitle') + 'Number of times media played: '+ mpc);
				$.ajax('../commonExam/hidMPC/'+mpc+'/'+candidateExamItemID, 
				{
				    dataType: 'json',
				    success: function (data,status,xhr) 
					{
				    },
				    error: function (jqXhr, textStatus, errorMessage) 
					{ 
						console.error('Error in time sync');
				    }
				});		
				isplaying=1;
				isplayallowed=false;
			}
			
		};
		pevnt.end = function(){		
			$('.jp-play').show();
			//$(this).jPlayer("destroy");
			isplaying=0;
			//$('#'+$(this).attr('id')).parents('div[id^=MMplayer_]').trigger(pevnt);	
			$('.jp-title').html($('#'+$(this).attr('id')).parents('div[id^=MMplayer_]').data('mediatitle') + 'Number of times media played: '+ mpc);
		};
		
		$('div[id^="'+$(langDiv).val()+'"]').find('div[id^="MMplayer_"][data-medialoadonready=false][data-ready=false]').each(function(){
			$(this).trigger(pevnt);		
			if(isplaying==1)
			{
				$('.jp-play').hide();
			}
			$('.jp-title').html($(this).data('mediatitle') + 'Number of times media played: '+ mpc);
		});
	}
	
	if($('#itype').val() === 'RIFORM' || $('#itype').val() === 'NOOPT')
	{
		var pevnt = jQuery.Event('initPlayer');	
		pevnt.end = function(){		
		};
		$('div[id^="'+$(langDiv).val()+'"]').find('div[id^="MMplayer_"][data-medialoadonready=false][data-ready=false]').each(function(){
			$(this).trigger(pevnt);		
			if(isplaying==1)
			{
				$('.jp-play').hide();
			}
			
		});
	}
}*/

function showError(errorText)
{
	$('#lblmessage',window.parent.document).hide();
	$('#error',window.parent.document).text(errorText);
	if($('#error',window.parent.document).css('display') != 'none')
		{
		$('#error',window.parent.document).css('display','none');
		}
	$('#error',window.parent.document).fadeToggle("fast", "linear");
	$('#error',window.parent.document).fadeToggle("fast", "linear");
	$('#error',window.parent.document).fadeToggle("fast", "linear");
	$('#error',window.parent.document).fadeToggle("fast", "linear");	
	$('#error',window.parent.document).fadeToggle("fast", "linear");
}

function showMessage(MessageText)
{
	$('#error',window.parent.document).hide();
	$('#lblmessage',window.parent.document).text(MessageText);
	$('#lblmessage',window.parent.document).show();
}

function submitRIFORMAnswer(timetaken,fileName)
{
	if($('#itype').val() == 'RIFORM')
	{
		$('#timeTakenInSec').val(timetaken);
		$('#optionFilePath').val(fileName);
		$('#Save').click();
		applyCls(clsans);
	}
	if($('#itype').val() == 'NOOPT')
	{
		$(curRecording).parents('.box').find('input.optionFilePath'+$(curRecording).data('candid')).val(fileName);
		$(curRecording).hide();
		$(curRecording).parent().parent().next('.notification').hide();
		$(curRecording).next('button.playbtn').data('filename',fileName);
		$(curRecording).next('button.playbtn').show();
		nextChatPerson();
	}
}

function isAnswerSaved()
{
	if($('#mode').val() === 'update')
		return true;
	
	switch($('#itype').val() == 'CMPSMQT' ? $('#subitype').val() : $('#itype').val()) 
	{
	    case "MCSC":
	    case "MCMC":
	    case "PI":
	    case "CMPS":
	    case "MM":
	    case "SCS":
	    case "TRUEFALSE":
	    case "YN":
			if($('input[id^=optionsAns]').length > 0 && $('input[id^=optionsAns]:checked').length > 0)
			{				
				return false;
			}
	        break;
	    case "MP":
	    	if($('option[id^=selOpt]').length > 0 && $('option[id^=selOpt]:selected').length > 0)
			{				
				return false;
			}
	        break;
	    case "MTC":
	    case "SQ":			
			if($('#ans > div[id^=div] > div[id^=opt]').length > 0) 
			{
				return false;			
			}			
	        break;
	    case "EC":
	    case "EW":
			var optionsAns = $('[id^=optionsAns]').val();
			if ((optionsAns !== undefined && optionsAns.trim().length > 0) || (newlySelectedFiles.length > 0)) {
			    return false;
			}
	    	break;
	    case "RWP":
	    case "FQFA":
	    case "WC":
	    	var optionsAns = $('[id^=optionsAns]').val();
			if(!(optionsAns === undefined) && optionsAns.trim().length > 0)
			{
				return false;
			}			
	    	break;	   
	    case "HS":
	    	if($('div.hs_pointer_di').length > 0)
    		{
	    		return false;
    		}
	    	break;
	    case "NFIB":
			if($('[id^=optionsAns]').val().trim().length > 0)
			{
				return false;
			}			
	    	break;
	    default:	    	
	}
	return true;
}
function changeFontSize(direction) {
	$FontSizeaffectedElements.each(function() {
		
        var $this = $(this);
        $this.css("font-size", parseInt($this.css("font-size")) + direction);
    //	var newSize = parseInt($this.css("font-size")) + direction;
     //   $this.css("font-size", newSize);
    });
}

function shuffle(array) 
{
	  var currentIndex = array.length, temporaryValue, randomIndex;
	
	  // While there remain elements to shuffle...
	  while (0 !== currentIndex) {
	
	    // Pick a remaining element...
	    randomIndex = Math.floor(Math.random() * currentIndex);
	    currentIndex -= 1;
	
	    // And swap it with the current element.
	    temporaryValue = array[currentIndex];
	    array[currentIndex] = array[randomIndex];
	    array[randomIndex] = temporaryValue;
	  }
	
	  return array;
}

function showSpotData(img)
{
	$('img[usemap]').rwdImageMaps();
	$('div.areaDivs:has(input:hidden[id^="x1_"][value!="0"], input:hidden[id^="y1_"][value!="0"])').each(function()
	{
		let di = document.createElement('div');
        let im = document.createElement('img');
        let cim = document.createElement('a');
        $(di).addClass("hs_pointer_di");
        $(im).addClass("hs_pointer");
        $(cim).addClass("close_hs_pointer_di");
        $(cim).attr('title','remove');
        $(im).attr('src','../resources/images/hs_pointer.png')
        $(di).css("left",parseInt($(this).find('input:hidden[id^="x1_"]').val())-20);
        $(di).css("top",parseInt($(this).find('input:hidden[id^="y1_"]').val())-6);
        $(di).css("position",'absolute');
        $(di).attr("data-x1",$(this).find('input:hidden[id^="x1_"]').val());
        $(di).attr("data-y1",$(this).find('input:hidden[id^="y1_"]').val());
        $(di).attr("data-areafor",$(this).find('input:checkbox').attr('class'));
        $(di).append(cim);
        $(di).append(im);
        
        $('#hs_img').after(di);
	});
	if($('#AllowAnswerUpdate',window.parent.document).val()=='false' && $('#mode').val()!='off') {
		$('a.close_hs_pointer_di').remove();
	}
}

function loadWords()
{
	var arr =shuffle($('#wcDiv').data('text').split(","));
	$.each(arr,function(i,v) {
		wc.push({text: v, weight: i, html:{class: v==$("#optionsAns").val() ? 'wc-selectedAnswer' : '' , style: i%3==0 ? 'writing-mode: tb-rl' : ''} ,handlers: {click: function() 
			{ 
				if($('#AllowAnswerUpdate',window.parent.document).val()=='false' && $('#mode').val()!='off') {
					return false;
				}
				$('#optionsAns').val($(this).text());
				$('#wcDiv > span.wc-selectedAnswer').each(function(){
					$(this).css('color', $(this).css('background-color'));
					$(this).css('background-color','rgb(255,255,255)');
					$(this).removeClass('wc-selectedAnswer'); 
				});
				
				$(this).css('background-color', $(this).css('color'));
				$(this).css('color', 'rgb(255,255,255)');
				$(this).addClass('wc-selectedAnswer'); 
				
				showMessage('Selected option:' + $(this).text());
			}
		}});
	});
	
	$('#wcDiv').jQCloud(wc, {
		  height: ($('.qdiv').height() - $('.qdiv > p').height() - $('.qdiv > br').height()),
		  removeOverflowing: false,
		  steps: 20,
		  colors: ["#e6194B", "#3cb44b", "#ffe119", "#4363d8", "#f58231", "#911eb4", "#42d4f4", "#f032e6", "#bfef45", "#fabebe", "#469990", "#e6beff", "#9A6324", "#800000", "#aaffc3", "#808000", "#ffd8b1", "#000075", "#a9a9a9", "#000000"],
		  fontSize: {
		        from: 0.05,
		        to: 0.02
		      },		  
		  delay	: 30,
		  center: {x: 0.5, y:0.5},
		  autoResize:	true,
		  afterCloudRender: function()
		  {
			  $('#wcDiv > span.wc-selectedAnswer').each(function(){
				  $(this).css('background-color', $(this).css('color'));
				  $(this).css('color', 'rgb(255,255,255)');
				  showMessage('Selected option:' + $(this).text());
			  });
		  }
	});
}

function allOKStartTimer()
{
	if(typeof window.parent.resumeTimer === "function" && window.parent.isReady)
	{
		window.parent.resumeTimer();	
	}
	else
	{
		setTimeout(allOKStartTimer, 300);
	}
}

//multiple image selection

function selectImage() {
    const input = document.getElementById('selAnsfile');
    
    if(isMobile){
	     input.setAttribute('accept', 'image/*');
	     input.setAttribute('capture', 'camera');
     }

    input.click();

}

function updateImageList() {
	const input = document.getElementById('selAnsfile');
	const updatedFiles = new DataTransfer();
    const imageList = document.getElementById('imageList');
    imageList.innerHTML = '';

    selectedFilesArr.forEach((image, index) => {
        const listItem = document.createElement('div');
        listItem.innerHTML = image.name+" "+`<button class="m-2 btn btn-outline-dark h-100 close btn-fl-unst" type="button" onclick="removeImage(`+index+`)">x</button>`;
        imageList.appendChild(listItem);
        updatedFiles.items.add(image);
    });
     input.value = '';
   input.files = updatedFiles.files;
}

function removeImage(index) {
	var input=document.getElementById('selAnsfile');
    selectedFilesArr.splice(index, 1);
    updateImageList();
}


//start
function changeInputValue() {
  var input = document.getElementById('selAnsfile');
  var existingFileName;

  if (input.files && input.files.length > 0) {
    newlySelectedFiles = Array.from(input.files);

    newlySelectedFiles.forEach(function (newFile) {
      var isDuplicate = selectedFilesArr.some(function (existingFile) {
        existingFileName = existingFile.name;
        return existingFile.name === newFile.name;
      });
      if (isDuplicate) {
        showModalForDuplicateModal(existingFileName, newFile);
      } else {
        selectedFilesArr.push(newFile);
        updateImageList(); 
      }
    });
    
  }
}

function showModalForDuplicateModal(existingFileName, newFile) {
  $('#confirmationModal').modal('show');
  $('#confirmationModal .btn-yes').off('click').on('click', function () {
    handleDuplicateConfirmation(existingFileName, newFile);
    $('#confirmationModal').modal('hide');
  });
}

function handleDuplicateConfirmation(existingFileName, newFile) {
  let i = selectedFilesArr.findIndex(file => file.name === existingFileName);
  if (i !== -1) {
    selectedFilesArr.splice(i, 1);
  }
  selectedFilesArr.push(newFile);
  updateImageList(); 
}

//end

function getUploadedFile(fileName){
	
	var parts = fileName.split(".");
	var ext = parts[parts.length - 1].toLowerCase();
	var venueId = $('#vc',window.parent.document).val();
	var paperId = $('#pi',window.parent.document).val();
	var eventId = $('#ei',window.parent.document).val();
	var url = $('#evurl',window.parent.document).val();
	//var url = 'http://localhost:8080/FileUploaderWeb';
	var candidateExamId = $('#candidateExamID').val();
	
	var src = url + '/FileUploader/displayAnswerFile?f=' + fileName + '&v=' + venueId + '&ext=' + ext + '&ev=' + eventId + '&p=' + paperId + '&ce=' + candidateExamId;

	if(ext === 'jpg' || ext === 'png' || ext === 'jpeg')
	{
		document.getElementById('fileContent').style.display = 'block';
	    var imgElement = $('<img />', {
	        'src': src, 
	        'width': '100%', 
    		'height': '100%',
	        'alt': 'No image found'
	    });
	    $('#fileContent').empty().append(imgElement);
	    $('#myFileModal').modal('show');
	}
	else if(ext === 'mp4')
	{
		document.getElementById('fileContent').style.display = 'flex';
			var videoRecElement = $('<video />', {
			    'controls': true,
			    'width': '70%', //300
    			'height': '70%',//200
			    'src': src,
			    'type': 'video/mp4',
			    'alt': 'No video found'
		}).attr({
            'controlsList': 'nodownload nofullscreen noremoteplayback', // Remove fullscreen & menu
            'disablePictureInPicture': true // Disable picture-in-picture mode
        });
		
		
			$('#fileContent').empty().append(videoRecElement);
			$('#myFileModal').modal('show');
	}
	else if(ext === 'mp3')
	{
		document.getElementById('fileContent').style.display = 'flex';
			var audioElement = $('<audio />', {
		        'controls': true,
		        'width': '300',
		        'height': '150',
		        'src': src,
		        'type': 'audio/mpeg', 
		        'alt': 'No audio found'
		    });
		    $('#fileContent').empty().append(audioElement); 
			$('#myFileModal').modal('show');
	} 
	else if(ext === 'pdf')
	{
		document.getElementById('fileContent').style.display = 'flex';
			var pdfElement = $('<iframe>', {
				'src':  src,
			    'width': '100%',
			    'height': '100%', 
			    'style': 'height:150px; zoom: ' + 1.5,
			});
		    $('#fileContent').empty().append(pdfElement); 
			$('#myFileModal').modal('show');
	}
	else
	{
		var downloadLink = document.createElement('a');
        downloadLink.href = src;
        downloadLink.download = fileName;
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
	}
}

function removeUploadedImage(fileName,index){

	$("#uploadedFile_"+index).remove();
	var alreadyUploadedFiles=$('#savedAnswerFileName').val();
	var uploadedFileArr = alreadyUploadedFiles.split(",");
	var filteredArr = uploadedFileArr.filter(function(item){
		return item !== fileName;
	});
	var resultString = filteredArr.join(",");
	$('#savedAnswerFileName').val(resultString);
	removedFilesArr.push(fileName);

}

function showDeleteConfirmation(fileName, index, customMessage) {
	// Store the default message
	const defaultMessage = "Are you sure you want to cancel this recording?";
	
	// Set dynamic message only if customMessage is provided
	if (customMessage) {
		customMessage = "Are you sure you want to "+customMessage+" this recording?";
		$('#confirmationMessage').text(customMessage);
	} 

	$('#cancelRecordingConfirmation').show();

	$('#confirmCanel').off('click').on('click', function() {
		$('#cancelRecordingConfirmation').hide();
		deleteFile(fileName, index);
		// Reset message to default for next time
		$('#confirmationMessage').text(defaultMessage);
	});

	$('#closeModal').off('click').on('click', function() {
		$('#cancelRecordingConfirmation').hide();
	});
}


function deleteFile(fileName,index){
	const videoStartButton = document.getElementById('videoStartButton');
	const audioStartButton = document.getElementById("audioStartButton");
	const overLayId=document.getElementById('overlayId');
	if(videoStartButton){
		videoStartButton.style.display = 'inline-block'; // Show start button if no file
		overLayId.style.display = 'inline-block';
		videoPreview.style.display='inline-block';
		addClasses();
	}else if(audioStartButton){
		audioStartButton.style.display = 'inline-block'; 
		audioContainer.style.display = "flex"; // Make sure it's visible again
		timerDisplay.style.display = "inline-block";
		addClasses();
	}
	
	
	$('#alreadyUploadedText').hide();
	deleteFileName(fileName,index);
	deleteFileFromServer(fileName);
}

function addClasses(){
	pauseIcon.classList.add('pta-'); 
	cancelIcon.classList.add('pta-'); 
	cancelIcon.style.display = 'flex';
	pauseIcon.style.display = 'flex';
}

function deleteRemovedFileFromServerOnSaveNext() {
	
	/*
		Added by VishalB on 29/10/2024
		
		No need call deleteFileName(fileName,index); 
		as on SaveAndNext updated "selectedFilesArr" arrayString 
		is as it is stored in ANSWERFILENAME colomn.
		
		e.g. selectedFilesArr = ["file1.jpg","file2.jpg","file3.jpg"]; 
			if we delete file2.jpg then updated selectedFilesArr = ["file1.jpg","file3.jpg"];
			And this updated arrayString is stored in ANSWERFILENAME colomn on SaveAndNext.
	*/
	removedFilesArr.forEach(function(file) {
		deleteFileFromServer(file);
	});
}

function deleteFileName(fileName,index) {
    var data = {
        candidateAnswerId: $('#candidateAnswerId').val(),
        fileName: fileName
    };

    $.ajax({
        url: '../exam/deleteFileName',
        type: 'POST',
        data: JSON.stringify(data),
        contentType: 'application/json',
        success: function(response) {
        if(response==true){
        		
			$("#uploadedFile_"+index).remove();
			var alreadyUploadedFiles = $('#savedAnswerFileName').val();
			var uploadedFileArr = alreadyUploadedFiles.split(",");
			var filteredArr = uploadedFileArr.filter(function(item){
				return item !== fileName;
			});
			var resultString = filteredArr.join(",");
			$('#savedAnswerFileName').val(resultString);
        }
        },
        error: function() {
            console.error('Error calling deleteFileName method in js.');
        }
    });
}


function deleteFileFromServer(fileName)
{	
	var formData = new FormData();
	
	formData.append("paperId", $('#pi',window.parent.document).val());
	formData.append("examEventId", $('#ei',window.parent.document).val());
	formData.append("candidateExamID", $('#candidateExamID').val());
	formData.append("examVenueCode", $('#vc',window.parent.document).val());
	formData.append("fileName", fileName);

	 return $.ajax({
	  type: "POST",
	  enctype: 'multipart/form-data',	  
	  url: `${$('#evurl',window.parent.document).val()}FileUploader/deleteFile`,
	 // url: 'http://localhost:8080/FileUploaderWeb/FileUploader/deleteFile',
	  data: formData,
	  processData: false,
	  contentType: false,
	  cache: false,
	  timeout: 600000,
	   success: function (data,status,xhr) 
		{
			console.log('deleted file '+ fileName +' from server');
	    },      
	  error: function()
	  	{
	  		console.error('Error occured in deleting '+ fileName +' file from server');
	  	}
     });
}