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
	$('a[id^=Sublnk]').on('click',function(e)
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
	});	
	$('#Reset').on('click',function(e){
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
			/*	$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#resetConfirmMsg',window.parent.document).val());
				$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text',$('#resetYesButton',window.parent.document).val());
				$('#msgModalLoader',window.parent.document).attr('data-footerbtn2text',$('#resetNoButton',window.parent.document).val());
				$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-red');
				$('#msgModalLoader',window.parent.document).attr('data-footerbtn2class','btn btn-success');
				
			    window.parent.triggerMsgLoader('on',function () {
			        //yes button
					window.parent.triggerMsgLoader('off');				
					$('#Reset').trigger(event);
			    },function () {
			    	//no button		   
			    	window.parent.triggerMsgLoader('off');
			    }); */
			    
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
						dualRecn.options=selOptions;
					if(cmpstxt!=''){
						dualRecn.dataofCMPS=cmpstxt;
					}
			    	
			   
			    	if($('input[id^=optionsAns]').length > 0 && $('input[id^=optionsAns]:checked').length <= 0)
					{
						showError($('#SelectOption',window.parent.document).val());
						canformsubmit=false;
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


			const rawItemType = $('#itype').val();
			const isCMPSMQT = rawItemType === 'CMPSMQT';

			const subItemType = $('#subitype').val();
			const itemID = isCMPSMQT ? $('#cursubitemID').val() : $('#fkItemID').val();

			// Add common fields
			dualRecn.timestamp = getFormattedIST();
			dualRecn.username = sessionStorage.getItem('username') || 'anonymous_user';

			// Clean any previous values
			delete dualRecn.itemType;
			delete dualRecn.subItemTypeofCMPSMQT;			

			// Store proper item type values
			if (isCMPSMQT) {
			  dualRecn.itemType = 'CMPSMQT';
			  dualRecn.subItemTypeofCMPSMQT = subItemType;
			} else {
			  dualRecn.itemType = rawItemType;
			}
	
			// Save in global store
			if (!window.parent.answerStore) window.parent.answerStore = {};
			window.parent.answerStore[itemID] = dualRecn;

			console.log("✅ Stored in parent answerStore:", itemID, dualRecn);




			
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
			
			if(canformsubmit && $('#itype').val() != 'EW'){			
				window.parent.runThis('Save',dualRecn);	
			}
		}
				
	});
	
	$('#frmQues').on('submit',function(e)
	{		
		if(!isResetClik && $('#itype').val() == 'CMPSMQT')
		{
			var nxtel = $('a[id^=Sublnk].current').next('a[id^=Sublnk]');
			if(nxtel.length > 0)
			{
				$('#cursubitemID').val($(nxtel).data('subqid'));
			}
			else
			{
				$('#Save').attr('name', 'Save');
				$('#Skip').attr('name', 'Skip');
			}
		}
		
		if(!canformsubmit)
		{
			canformsubmit=true;
			return false;
		}
		else if(submit==0)
		{
			submit=1;				
			return true;
		}
		else if ((submit==1) && ($('#itype').val()=='PRT'))
		{
			return true;
		}
		else
		{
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
	        $(im).attr('src','../resources/images/hs_pointer.png')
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