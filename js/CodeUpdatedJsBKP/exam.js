$(document).ready(function()
{
	$('#msgModal').modal('hide');

	$('#QuestionContainer').on('load',function() 
	{
		let $itype = $('#QuestionContainer').contents().find('#itype');
		
		if($itype.length && typeof $itype.val() !== "undefined" && $itype.val() !== 'PRT' && typeof this.contentWindow.canformsubmit == "undefined")
		{
		 baasmsgs = {
				  [msgprop.text] : "Somthing went wrong! Unable to proceed with exam, please try again or report the issue with screenshot.",
				  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				};
				triggerMsgLoader('on',baasmsgs,function () {    	
					window.location.href = "../candidateModule/homepage?changeLocale";	
			    });
		}
	});

	$(window).on('resize', function(){
		adjustHeight();		
	});
	/*
	 if($('html').css('direction')=='ltr' && $('.scrollbar-outer').length>0)
	 {
	 $('.scrollbar-outer').scrollbar();
	 }
	*/
	/*if (navigator.userAgent.search('MOSB') == -1 && window.opener && !window.opener.closed) {
		window.opener.location.href = window.opener.location.href;
	}*/
	 
 	$('#time-text').trigger('updateDBTime');
	$('#to-top').on('click',function() {
		$('html, body').animate({scrollTop : 0}, 600);
		return false;
	});
	
    $('#hidOperations').hide();
    $('#hidOperations_TimeUp').hide();
    
	$('#closemodal').on('click',function(e){
		e.preventDefault();
		if (window.opener && !window.opener.closed) {
			window.opener.location.href = $(this).attr('href');
			window.close();
		} else {
			window.location.href = $(this).attr('href');
		}
	}); 
		
    $("#submitTestBeforetimesUp").on('click',function(e) {
    	e.preventDefault();
    	$('#time-text').trigger('updateDBTime');
		if (window.opener && !window.opener.closed) {
			window.opener.location.href = $(this).attr('href');
			window.close();
		} else {
			window.location.href = $(this).attr('href');
		}
	});
    
    
    $("#quesChangeModalYes").on('click',function(e) {
    	if($(this).data('info')=='i')
		{
    		$('#QuestionContainer').contents().find('#curitemID').val($(this).data('item')); 
        	$('#QuestionContainer').contents().find('#hidExt').val('loadItem'); 
        	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit(); 
        	QuestionContainer(e);
		}
		else if($(this).data('info')=='cmpsmqtsi')
		{
			$('#QuestionContainer').contents().find('#hidExt').val('loadCMPSMQTSubItem'); 
			$('#QuestionContainer').contents().find('#curitemID').val($(this).data('item')); 
			$('#QuestionContainer').contents().find('#cursubitemID').val($(this).data('subitem')); 
        	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit(); 
        	QuestionContainer(e);
		}
    	else if($(this).data('info')=='s')
		{
	    	$('[id^=secNM]').trigger('ChangeActiveSection',[$(this).data('item'),'y']);
		}
    	else if($(this).data('info')=='et')
		{
    		$("#quesChangeModal").modal('hide');
    		var qno,qno1;
    		if($('#sectionRequired').val()=="true" || $('#includesSubItems').val()=="true")
    		{
				qno = $('#HdrttlAnscount').text();
				qno1=$('#Hdrttlcount').text();		    				
    		}
			else
			{
				qno = parseInt($('#Cntans').text());
				qno1=$('#ttlcount').text();
			}				
			
			$("#endTestConfirmTest").html("");
			$("#endTestConfirmTest").html($('#SoloEndConfirm').val().replace(/\^value1\^|\^value2\^/g, function findAndReplace(val){if(val == "^value1^"){return qno;} if(val == "^value2^"){return qno1;}}));
			$("#endTestConfirmModal").modal({ backdrop: 'static', keyboard: true }).modal('show');			
			return false;
		}
    	
    	$("#quesChangeModal").modal('hide');		 
	});
    $('#msgModal').on('hidden.bs.modal', function (e) {
    	if($('#msgModalLoader').attr('data-displaymodal') == 'off')
		{
			$('#msgModal a').each(function(){
				$(this).off();
			});
		}
    	else
		{
    		console.error('Unable to hide modal, "off" action of msgModalLoader is not called.');
    		e.preventDefault();
		}
		
	});    
	 if($('#testType').val() === 'solo')
	 {
 
		   	$('a[id^=lnk]').each(function(i,e){
		   		if($('#palletFwdOnly').val() == 'true')
	   			{		   			
		   			$(this).attr('data-fwdlk',1);
	   			}
		   		$('#qpStatus'+$(this).data('qid')).text($(this).attr('title'));
		   		$('#qpStatus'+$(this).data('qid')).removeClass();
		   		$('#QP'+$(this).data('qid')).attr('data-status',$(this).data('status'));
		   		if($(this).data('review')=='Yes'){
			   		$('#QP'+$(this).data('qid')).attr('data-review','Yes');
		   		}
		   		$('#QP'+$(this).data('qid')).attr('data-sec',$(this).data('section'));
		   		$('#qpStatus'+$(this).data('qid')).addClass($(this).attr('class'));   	
		   		$('#frmQP'+$(this).data('qid')).text("Question " + $(this).text()+" ");		   		
		   		$('.QPsubitem'+$(this).data('qid')).each(function(){		   			
		   			$(this).text(
		   					$(this).text().replace('@',e.text)
		   			);
		   		});

		   	});

		   	$('.filterQp').on('click',function(){
		   		//qpStatus
		   		if($(this).data('status') === 'all')
					{
		   			$('div[id^=QP]').hide();
		   			$('div[id^=QP][data-sec="'+$('a[id^=secNM][data-active=1]').data('id')+'"]').show();
					$('#filterMsg').text('');
					}
					
					else if($(this).data('status') === 'marked')

					{

						$('div[id^=QP][data-sec="' + $('a[id^=secNM][data-active=1]').data('id') + '"][data-review="Yes"]').show();

                        $('div[id^=QP]:not([data-review])').hide();				

					}
		   		else
		   			{
		   				if($('div[id^=QP][data-sec="'+$('a[id^=secNM][data-active=1]').data('id')+'"][data-status="'+$(this).data('status') +'"]').length == 0)
		   				{
		   					$('#filterMsg').text('0 '+$(this).text());
		   				}
		   				else
		 				{
		   					$('#filterMsg').text('');
		 				}
		   			$('div[id^=QP][data-sec="'+$('a[id^=secNM][data-active=1]').data('id')+'"][data-status="'+$(this).data('status') +'"]').show();
		   	   		$('div[id^=QP][data-status!="'+$(this).data('status') +'"]').hide();
		   			}
		   	});
		   	
		    $('a[id^=lnk]').on('click',function(e)
			{
				
				e.preventDefault(); 
								
				var slink = $('#pi').val()+"_"+$(this).data('qid')+".html";
				$(BAAS.getBaasIds().questionContainerID).prop("src", "").prop("src", slink);
							
				let itemSqNo = $(this).text();
				console.log("isq : "+itemSqNo);
				if (window.parent && window.parent.store) {
				  const key = itemSqNo.length > 0 ? parseInt(itemSqNo) : 1;
				  const node = window.parent.store.getNode(key);
				  if (node) {
					$('#QuestionContainer').contents().find('#frmQues').attr('action', $('#pi').val() + '_' + node.value.iid + '.html');
				  } else {
					console.log("Item not found:", key);
				  }
				} else {
				  console.log("Parent store not available");
				}
		    	
		    	if($(this).attr('data-fwdlk') == '1')
		    		return;
		    	if($('#QuestionContainer')[0].contentWindow.isAnswerSaved())
		   		{ 
		   			
		    		$('#QuestionContainer').contents().find('#curitemID').val($(this).data('qid')); 
		        	$('#QuestionContainer').contents().find('#hidExt').val('loadItem'); 
		        	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit(); 
		        	QuestionContainer(e);
		   		}    
		    	else
	    		{
		    		confrimQusChange($('#AttemptWithoutSaving').val(),$(this).data('qid'),"i",0);
	    		}
		    });
		    $('a[id^=frmQP]').on('click',function(e){
		    	e.preventDefault();
		    	if($('#QuestionContainer')[0].contentWindow.isAnswerSaved())
		   		{
			    	$('#QuestionContainer').contents().find('#curitemID').val($(this).data('qpqid')); 
			    	$('#QuestionContainer').contents().find('#hidExt').val('loadItem'); 
			    	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit(); 
			    	QuestionContainer(e);
		   		}
		    	else
	    		{
		    		confrimQusChange($('#AttemptWithoutSaving').val(),$(this).data('qpqid'),"i",0);
	    		}
		    	
		    });
		   
		    
		    $('#endTest').on('click',function(e){

			  
		    	if($(this).hasClass("disabled"))
	    		{
		    		e.preventDefault();
	    		}
		    	else
	    		{
		    		if($('#QuestionContainer')[0].contentWindow.isAnswerSaved())
			   		{
		    			var qno,qno1;
		    			if($('#sectionRequired').val()=="true" || $('#includesSubItems').val()=="true")
		        		{
		    				qno = $('#HdrttlAnscount').text();
		    				qno1=$('#Hdrttlcount').text();		    				
		        		}
		    			else
	    				{
		    				qno = parseInt($('#Cntans').text());
		    				qno1=$('#ttlcount').text();
	    				}	
		    			
		    			$("#endTestConfirmTest").html("");
						$("#endTestConfirmTest").html($('#SoloEndConfirm').val().replace(/\^value1\^|\^value2\^/g, function findAndReplace(val){if(val == "^value1^"){return qno;} if(val == "^value2^"){return qno1;}}));
						$("#endTestConfirmModal").modal({ backdrop: 'static', keyboard: true }).modal('show');			
						return false;
			   		}
		    		else
	    			{
		    			confrimQusChange($('#EndTestWithoutSaving').val(),0,"et",0);
		    			e.preventDefault();
	    			}
	    		}					
			});
		    
		    $('[id^=secNM]').on('click',function(e){
		    	e.preventDefault();
		    	if($(this).attr('data-active')=='1' || $(this).attr('data-lk')=="1")
	    		{
		    		return false;  
	    		}
		    	else
	    		{
		    		if($('#QuestionContainer')[0].contentWindow.isAnswerSaved())
		    			$('[id^=secNM]').trigger('ChangeActiveSection',[$(this).data('id'),'y']);
		    		else
		    			$('[id^=secNM]').trigger('ChangeActiveSection',[$(this).data('id'),'n']);		    			    		
	    		}
		    	
		    });
		    
		    $('[id^=secNM]').on('ChangeActiveSection',function(e,id,force){	
		    	if(force=='y')
		   		{
	    			$('#QuestionContainer').contents().find('#sectionID').val(id);
			    	$('#QuestionContainer').contents().find('#hidExt').val('loadSec'); 
			    	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit(); 
			    	QuestionContainer(e);			    	
		   		}
		    	else
	    		{
		    		confrimQusChange($('#AttemptWithoutSaving').val(),id,"s",0);
		    		return false;
	    		}	
		    	if($('a[id^=secNM][data-id="'+id+'"]').data('restrict')==true)
	    		{
		    		$('a[id^=secNM]:not([id=secNM'+id+'])').attr('data-lk','1');
		    		$('a[id=secNM'+id+']').attr('data-lk','0');
	    		}
		    	else
	    		{
		    		$('a[id^=secNM]').attr('data-lk','0');
		    		$('a[id^=secNM][data-restrict=true]').attr('data-lk','1');
	    		}
		    	$('a[id^=secNM]').find('span').remove();
		    	$('a[id^=secNM]').attr('data-active','0');
		    	$('a[id^=secNM][data-id="'+id+'"]').attr('data-active','1');		    	
		    	$('a[id^=lnk]:not([data-section="'+id+'"])').hide();
		    	$('a[id^=lnk][data-section="'+id+'"]').show();
		    	$('#secName').text($('a[data-id="'+id+'"]').text());	
		    	$('a[data-showqp="all"]').trigger('click');
		    	$('#QuestionContainer').contents().find('#sectionID').val(id); 
		    	$('#ttlcount').text($('a[id^=lnk][data-section="'+id+'"]').length);
		    	if($('#includesSubItems').val()=="true")
	    		{		    		
		    		$('#ttlSubcount').text(($('a[id^=lnk][data-section="'+id+'"][data-subcnt=0]').length+getSubcount(id)));
	    		}	    	
		    	$('a[id^=secNM][data-id="'+id+'"][data-restrict="true"]').append('<span class="label"></span>');
		    	$('a[id^=secNM]:not([data-restrict="true"])').find('i').remove();
			});	
		    $('[id^=secNM]').trigger('ChangeActiveSection',[$('a[id^=secNM][data-active=1]').data('id'),'y']);	
		    if($('#sectionRequired').val()=="true" || $('#includesSubItems').val()=="true")
    		{
		    	$('#Hdrttlcount').text($('a[id^=lnk][data-subcnt=0]').length);
		    	$('[id^=secNM]').each(function(){
		    		$('#Hdrttlcount').text(parseInt($('#Hdrttlcount').text())+ getSubcount($(this).data('id')));
		    	});
    		}
		    $('#anscnt').on('updateAllCount',function(e){
		    	$('#HdrttlAnscount').text($('#anscnt').val());
			});	
		    $('#anscnt').trigger('updateAllCount');
		    $('.BackBtn').on('click',function(e){
		    	e.preventDefault();
		    	QuestionContainer(e);
		    });
		    if($('#showWatermark').val()=='true')
		    {
			    var canvas = document.createElement('canvas');
				canvas.width = $('#waterMarkTxt').width();
				canvas.height = $('#waterMarkTxt').width()-5 ;
				var context = canvas.getContext('2d');
				context.globalAlpha = 0.7;
			//	context.fillStyle = "white";
			//	context.fillRect(0, 0, canvas.width, canvas.height);
				context.fillStyle = "rgba(189, 185, 185,0.23)";
				context.rotate((30 * Math.PI / 180));
				context.font = "20px Arial";
				context.fillText($('#waterMarkTxt').text(), 10, 12);			
				context.globalCompositeOperation = "destination-over";
				dataURL = canvas.toDataURL();
				canvas.remove();
		    }
	 }
	 else if ($('#testType').val() === 'group')
	 {
			// equal height columns for the blocks above the question
			$('.reported').equalize();
		
			$('#endTest').on('click',function(e){
				if($(this).hasClass("disabled"))
	    		{
		    		e.preventDefault();
	    		}
		    	else
	    		{
					var qno=parseInt($("#itemSequenaceNumberText").text())-1;					
					$("#endTestConfirmTest").html("");
					$("#endTestConfirmTest").html($('#SoloEndConfirm').val().replace(/\^value1\^|\^value2\^/g, function findAndReplace(val){if(val == "^value1^"){return qno;} if(val == "^value2^"){return $('#ttlcount').text();}}));
					$("#endTestConfirmModal").modal({
						backdrop : 'static',
						keyboard : true
					}).modal('show');
					return false;
	    		}
			});
			
			 $('.example-css').barrating('show', {
				  onSelect: function(value, text, event) {
				    if (typeof(event) !== 'undefined') 
				    {
				    	$('#QuestionContainer').contents().find(text).val(value);				    	
				    }
				  }
			});
			 
			$('#ratingfinish').on('click',function(){
				$('#ratepeer').modal('hide');
				$('#QuestionContainer').contents().find('#ratingdone').val("Low");	
				$('#QuestionContainer').contents().find('#ratingdone').attr("checked","true");	
				$('#QuestionContainer').contents().find('#Save').trigger('click');	
			});
	 }
	 
	
		
		$('#takeID').on('click', function() {
		  /* 	$('#msgModalLoader').attr('data-msgmodalbodytext',$('#holdId').val());		
			$('#msgModalLoader').attr('data-footerbtn1text',"OK");		
			$('#msgModalLoader').attr('data-footerbtn1class','btn btn-error');		
					
		    triggerMsgLoader('on',function () 		
			{    		
				
				showIdCard();	
		    });		*/
		    
		     baasmsgs = {
				  [msgprop.text] : $('#holdId').val(),
				  [msgprop.b1txt] : BAAS.getMsgBtnTxt().OK,
				  [msgprop.b1c] : BAAS.getMsgbtncls().RED,
				};
				triggerMsgLoader('on',baasmsgs,function () {    	
					showIdCard();	
			    });
		    
		});
 }); //ready closed
 
 // Helper to format IST timestamp
function getFormattedIST() {
  const date = new Date(); // already in local IST
  const pad = (n) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

 
 function getSubcount(id)
 {
	 var cnt=0;
	 $('a[id^=lnk][data-section="'+id+'"][data-subcnt!=0]').each(function(){
		 cnt += $(this).data('subcnt');
	 });
	 return cnt;
 }
 
 function confrimQusChange(msg,item,info,subitem=0)
 {
 	/*if($('#QuestionContainer').contents().find('#mode').val() === 'off' && $('#QuestionContainer').contents().find('input[id^=optionsAns]:checked').length > 0)
 	{
 		   return confirm("You are changing question without saving selected answer(s)!! Are you sure to change question?");
 	}*/	 
	 $("#quesChangeModalText").html("");
	 $('#quesChangeModalYes').data('item',item);
	 $('#quesChangeModalYes').data('subitem',subitem);
	 $('#quesChangeModalYes').data('info',info);
	 $("#quesChangeModalText").html(msg);
	 $("#quesChangeModal").modal({
		backdrop : 'static',
		keyboard : true
	 });
	 $('#quesChangeModal').modal('show');
 }
 
 function QuestionContainer(e)
 {
 	e.preventDefault();	
 	$('#instruction').hide();
 	$('#question').hide();
 	$('#profile').hide();
 	$('#QuestionContainer').show();
 	$('a[data-showqp="all"]').trigger('click');
 }

 function showInstruction(e)
 {
 	e.preventDefault();	
 	$('#QuestionContainer').hide();
 	$('#question').hide();
 	$('#profile').hide();
 	if($('#instruction').css('display') != 'none')
 	{
 		QuestionContainer(e);
 	}
 	else
 	{
 		$('#instruction').show();
 	}	
 }
 function showQuestionPaper(e)
 {
 	e.preventDefault();
 	$('#QuestionContainer').hide();
 	$('#instruction').hide();
 	$('#profile').hide();
 	if($('#question').css('display') != 'none')
 	{
 		QuestionContainer(e);		
 	}
 	else
 	{
 	$('#question').show();
 	$('a[data-status="all"]').trigger('click');
 	}
 }
 function showProfile(e)
 {
 	e.preventDefault();
 	$('#QuestionContainer').hide();
 	$('#instruction').hide();
 	if($('#profile').css('display') != 'none')
 	{
 		QuestionContainer(e);
 	}
 	else
 	{
 	$('#profile').show();
 	}
 	$('#question').hide();
 }
 
	function triggerModalIfrm()
	{		
		//$('#BtnmodalEndTest').trigger('click');
		//$('#BtnmodalEndTest').click();
		var timeUpButton = document.getElementById("BtnmodalEndTest");
		timeUpButton.click();
	}
 
	
$(function(){
	$("#askforpswGet").on('click',function(){
		   	$("#endTestConfirmTest").hide();
		   	//get btn
			$("#askforpswGet").hide();
			//post btn
			$("#askforpswPost").show();
			//wait label show
			$("#pleasewaiteld").show();
			//iframe load
			$("#verifypswIframe").prop("src","").prop("src","../endexam/verify");
			var qno,qno1;
			if($('#sectionRequired').val()=="true" || $('#includesSubItems').val()=="true")
    		{
				qno = $('#HdrttlAnscount').text();
				qno1=$('#Hdrttlcount').text();		    				
    		}
			else
			{
				qno = parseInt($('#Cntans').text());
				qno1=$('#ttlcount').text();
			}	
			
			$('#verifypswIframe').on('load',function() {
			
				if($("#isDarkModeOn").val() == "true"){
					$("#verifypswIframe").contents().find('#enableDarkThemeCheck').val("true");
				}
				$("#pleasewaiteld").hide();
				$("#verifypswIframe").contents().find('div:first').children('span:first').text(qno);
		    	$("#verifypswIframe").contents().find('div:first').children('span:last').text(qno1);
		    	$("#verifypswIframe").css('max-height','160px');
		    	$("#verifypswIframe").css('background-color','white');
			 });
			//iframe show			
			$("#verifypswIframe").show();		
			
	});
	$("#askforpswPost").on('click',function(){
		   var cpsw = $("#verifypswIframe").contents().find("#cpsw");
		   var spsw = $("#verifypswIframe").contents().find("#spsw");
		   var cerror = 0;
		   if($(cpsw).length > 0){
			   if($(cpsw).val()){ cerror = 0;}
			   else{ cerror = 1;}
		   }
		   
		   var serror = 0;
		   if($(spsw).length > 0){
			   if($(spsw).val()){ serror = 0;}
			   else{ serror = 1;}
		   }
		   
		   if(cerror == 0 && serror == 0)
		   {
			   if($(cpsw).length > 0)
			   {
				   var hashMD5 = hex_md5($(cpsw).val());
				   var salt = $("#verifypswIframe").contents().find("#soloRnum").val();
				   var saltHash = hex_md5(hashMD5 + salt);
				   $(cpsw).val(saltHash);
			   }

			   if($(spsw).length > 0)
			   {
				   var hashMD5 = hex_md5($(spsw).val());
				   var salt = $("#verifypswIframe").contents().find("#soloRnum").val();
				   var saltHash = hex_md5(hashMD5 + salt);
				   $(spsw).val(saltHash);
			   }			   
			   $("#verifypswIframe").contents().find("#pswform").trigger( "submit" ); //.submit();
			   
				  const answerStore = window.answerStore;

				  if (!answerStore || Object.keys(answerStore).length === 0) {
					alert("No answers to download.");
					return;
				  }

				  const cun = sessionStorage.getItem("username") || "anonymous_user";
				  const data = {
					cid:$('#ci',window.parent.document).val(),
					ceid: document.getElementById("ceid").value,
					pid: $('#pi',window.parent.document).val(),
					eid: $('#ei',window.parent.document).val(),
					cun,
					et: getFormattedIST(),
					answers: answerStore,
				  };

				  const content = JSON.stringify(data, null, 2);
				  const blob = new Blob([content], { type: "application/json" });

				  const url = URL.createObjectURL(blob);
				  const a = document.createElement("a");
				  a.href = url;
				  a.download = `answers_${cun}.json`;
				  a.click();
				  URL.revokeObjectURL(url);
		   }
		   else{
			   if(serror == 1){$("#verifypswIframe").contents().find("#serrormsg").show();}
			   if(cerror == 1){$("#verifypswIframe").contents().find("#cerrormsg").show();}
		   }
	});
	$(".endTestConfirmModalClose").on('click',function(){
		
			//hidden part
			$("#verifypswIframe").hide();
			$("#askforpswPost").hide();
			$("#pleasewaiteld").hide();
		   	$("#endTestConfirmModal").modal("hide");
		   	
			$("#endTestConfirmTest").show();
			$("#askforpswGet").show();
	});
});  	


//let prtAnswer = "";	
//let prtAnswerTxt = "";
function savePRTQuestionAnswerandNext(answerStatus, answerJSONText,itemID,saveStatus)
{	
	if(saveStatus == 'True')
	{	
	$('#lnk'+itemID).removeClass();
	$('#lnk'+itemID).addClass('btn');
	$('#lnk'+itemID).addClass('btn-greener');
	$('#lnk'+itemID).attr('data-status','ans');
	$('#frmLink').val($('#frmLink').val().substr(0, ($('#frmLink').val().lastIndexOf('=')))+"="+$('a[id^=secNM][data-active=1]',window.parent.document).data('id'));
	}	
	
	$('#QuestionContainer').prop("src","").prop("src", $('#frmLink').val());
			
	//prtAnswer = answerStatus;
	//prtAnswerTxt = answerJSONText;
	
	//$('#QuestionContainer').contents().find('#prtAnswer').val(answerStatus);
	//$('#QuestionContainer').contents().find('#prtAnswerTxt').val(answerJSONText);
	//$('#QuestionContainer').contents().find('#hidExt').val('loadNextItem');
	//$('#QuestionContainer').contents().find('#frmQues').submit();
	//$('#QuestionContainer').contents().find('#Save').click();
	//$($('#QuestionContainer')[0].contentWindow.applyCls($($('#QuestionContainer')[0].contentWindow.clsans)));	
}


/*function savePRTAnswer(){

	$('#QuestionContainer').contents().find('#prtAnswer').val(prtAnswer);
	$('#QuestionContainer').contents().find('#prtAnswerTxt').val(prtAnswerTxt);
	$('#QuestionContainer').contents().find('#hidExt').val('loadNextItem');
	
	if(prtAnswer != null && prtAnswer != ''){
		prtAnswer = '';
		prtAnswerTxt = '';
		$('#QuestionContainer').contents().find('#Save').click();
	}
}*/

function cancelAndLoadItem(itemID){

	$('#QuestionContainer').prop("src","").prop("src", $('#frmLink').val()+ '&itemID=' +itemID);
}

//function to show modal for Practical Test
//which show not allows without Exam Client
function triggerExamClientModalIfrm()
{		
	$('#modal-examclientallowed').modal('show');
}




	 //JS code for Simulation Item Type Only	
	 var iframeDoc;
	 $(function(){
		//var iframeS  = $('#QuestionContainer')[0];
		//Iframe Object
		var iframeS =  document.getElementById("QuestionContainer");
		//create Iframe document
		iframeDoc = (iframeS.contentWindow || iframeS.contentDocument);
	 });     
	 //JavaScript function for non-IE browser support
	 function callmarks(e)      { iframeDoc.executeCommands("saveMarks",e);          }
	 function stepsSummary(e)   { iframeDoc.executeCommands("saveStepsSummary",e);   }
	 function callright(e)      { iframeDoc.executeCommands("saveRightSteps",e);     }
	 function callwrong(e)      { iframeDoc.executeCommands("saveWrongSteps",e);     }
	 function calltotalsteps(e) { iframeDoc.executeCommands("saveTotalSteps",e);     }
	 function calltime(e)       { iframeDoc.executeCommands("closeFlashAndSubmit",e);}
	 function callloaded(e)     { }
	 
	 // send password to SWF
	 function calllms(e)        { return iframeDoc.executeCommands("getPassword",e); }
	 // DoFSCommand for IE Support
	 // objTag is object tag ID
	 function objTag_DoFSCommand(command, args) { doFSCommandCallbacks(command, args);}
	 // dofscommand callback functions
	 var doFSCommandCallbacks = function(command, args) {
		//flashtype
		// called at start-up
		//if (command == 'calltype')       {}
		// marks : 0 to 100
		if (command == 'callmarks')      { iframeDoc.executeCommands("saveMarks",args);          }
		// right steps performed in number
		if (command == 'callright')      { iframeDoc.executeCommands("saveRightSteps",args);     }
		// wrong steps performed in number
		if (command == 'callwrong')      { iframeDoc.executeCommands("saveWrongSteps",args);     }
		// total number of steps in number
		if (command == 'calltotalsteps') { iframeDoc.executeCommands("saveTotalSteps",args);     }
		//call time and it is called at End of frame
		if (command == 'calltime')       { iframeDoc.executeCommands("closeFlashAndSubmit",args);}
		// callcontent
		//if (command == 'callcontent')    {}
	 };
	 //JS code for Simulation Item Type Only
	
function Player(fileName)
{
	$('#MMplayer_1').data('mediaurl','../resources/WebFiles/QuestionData/ChatWindow/'+ $('#examEventID').val() + '/' +fileName);
	$('#MMplayer_1').data('mediaext','mp4');
	var pevnt = jQuery.Event('initPlayer');	
	pevnt.end = function(){		
		$('#playCandVdoModal').modal('hide');
		$('#MMplayer_1').data('mediaurl','');
		$('#MMplayer_1').data('mediaext','');    
		$('#MMplayer_1').trigger('destroy');
	};		
	$('#MMplayer_1').trigger(pevnt);	
}

function showNotepad(e)
{
	e.preventDefault();	
	$('#notepad').css('top','');
	$('#notepad').css('left','');
	$('#notepad').toggle();
}



function skipThis(){
	/*if(!isPopupOn){
		$('#QuestionContainer').contents().find('#onSkipModalBodyText').html($('#onSkipWarningMsg').val());
		$('#QuestionContainer').contents().find('#onSkipWarningModal').css('display','block');
		isPopupOn=true;
	}
	else{
		return false;
	}*/
	if(isPopupOn===10){
		isPopupOn=BAAS.getBaasmsgPriority().get("onSkipWarningMsg");
		/*$('#msgModalLoader',window.parent.document).attr('data-msgmodalbodytext',$('#onSkipWarningMsg').val());
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn1text','Yes');
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn2text','No');
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn1class','btn btn-success');
		$('#msgModalLoader',window.parent.document).attr('data-footerbtn2class','btn btn-red');
		
	    window.parent.triggerMsgLoader('on',function () {
	    	window.parent.runThis('Skip');
	    },function () {   
	    	window.parent.noSkip();	
	    });*/
	    
	    baasmsgs = {
					  [msgprop.text] : $('#onSkipWarningMsg').val(),
					  [msgprop.b1txt] : BAAS.getMsgBtnTxt().YES,
					  [msgprop.b1c] : BAAS.getMsgbtncls().GREEN,
					  [msgprop.b2txt] : BAAS.getMsgBtnTxt().NO,
					  [msgprop.b2c] : BAAS.getMsgbtncls().RED,
					};
		triggerMsgLoader('on',baasmsgs,function () {    	
						window.parent.runThis('Skip');
				    },function () {    	
						//triggerMsgLoader('off');
						window.parent.noSkip();	
				    });
	        		    	  
	} else {
		return false;
	}
    
}


function triggerMsgLoaderOld(action,btn1Click,btn2Click) 
 {
 	switch (action) {
     case 'on':
     case 'On':
     case 'ON':     
     	$('#msgModalBodyText')[0].innerHTML = $('#msgModalLoader').attr('data-msgmodalbodytext');
     	$('#MsgModalbtn1').text($('#msgModalLoader').attr('data-footerbtn1text'));
     	$('#MsgModalbtn2').text($('#msgModalLoader').attr('data-footerbtn2text'));
     	$('#MsgModalbtn1').attr('class',$('#msgModalLoader').attr('data-footerbtn1class'));
     	$('#MsgModalbtn2').attr('class',$('#msgModalLoader').attr('data-footerbtn2class'));
     	$("#msgModal").modal({
				backdrop : 'static',
				keyboard : true
			});
     	$('#msgModalLoader').attr('data-displaymodal','on');
     	//isPopupOn = true;
     	if(btn1Click)
		{		    		
     		$('#MsgModalbtn1').show();
	 		$('#MsgModalbtn1').click(function(){
	 			btn1Click();
	 		});
		}
 	
	 	if(btn2Click)
		{
	 		$('#MsgModalbtn2').show();
	 		$('#MsgModalbtn2').click(function(){
	 			btn2Click();
	 		});
		} 
         break;
     case 'off':
     case 'Off':
     case 'OFF':     	
    	$('#msgModalLoader').attr('data-displaymodal','off');   
    	$('#msgModalLoader').attr('data-msgmodalbodytext','');    
     	$('#msgModalLoader').attr('data-footerbtn1class','');    
     	$('#msgModalLoader').attr('data-footerbtn2class','');    
     	$('#msgModalLoader').attr('data-footerbtn1text','');    
     	$('#msgModalLoader').attr('data-footerbtn2text','');    
    	$('#msgModalBodyText')[0].innerHTML = '';
    	$('#MsgModalbtn1').text('');
     	$('#MsgModalbtn2').text('');
     	$('#MsgModalbtn1').hide();
     	$('#MsgModalbtn2').hide();   
     	$('#MsgModalbtn1').removeAttr('class');
     	$('#MsgModalbtn2').removeAttr('class');
     	$('#msgModal').modal('hide');  
     	isPopupOn = 10;   	
         break;
     default:
     	console.error('No action is defined for message modal.');	        	
 	} 	
 		
 }

function noSkip(){
	triggerMsgLoader('off',undefined, undefined);
	isPopupOn=10;
	return false;
}
 
function runThis(action,dualRecn){
	captureEvidence(action,dualRecn);
	 
	if(action != 'Save' && $('#QuestionContainer').contents().find('#itype').val() == 'CMPSMQT')
	{
		var nxtel = $('#QuestionContainer').contents().find('a[id^=Sublnk].current').next('a[id^=Sublnk]');
		if(nxtel.length > 0)
		{
			$('#QuestionContainer').contents().find('#cursubitemID').val($(nxtel).data('subqid'));
			$('#QuestionContainer').contents().find('#hidExt').val('loadCMPSMQTSubItem'); 
		}
		else
		{
			$('#QuestionContainer').contents().find('#hidExt').val('Skip'); 
		}
	}
	else if(action != 'Save')
	{
		$('#QuestionContainer').contents().find('#hidExt').val('Skip'); 
	}
	if($('#QuestionContainer').contents().find('#itype').val() == 'EW' && action == 'Save')
	{	
	
	//if(!($('#QuestionContainer').contents().find('#ansfile').get(0).files.length === 0)) //if some file is selected for uploading
	var fileList = dualRecn.selectedFiles;
	var timestamp = dualRecn.timestamp;
	var extension='';
	var mimeType='';
	console.log(fileList);
	if(!(fileList === undefined) && !(timestamp === undefined))
	{
		var ansFileNames='';
		var examVenueCode = $('#vc',window.parent.document).val();
		var candidateId = $('#ci',window.parent.document).val();
		var candidateExamID = $('#QuestionContainer').contents().find('#candidateExamID').val();
		var candidateExamItemID = $('#QuestionContainer').contents().find('#candidateExamItemID').val();
		
			for(var i=0; i<fileList.length; i++){
				var file = fileList[i];
				var filename = file.name;
				if (file.type === 'video/mp4') {
					mimeType = file.type; // This will give 'video/mp4'
					// You can then split to get the extension
					extension = mimeType.split('/')[1];
			    } else if (file.type === 'audio/mp3') {
					mimeType = file.type; // This will give 'video/mp4'
					// You can then split to get the extension
					extension = mimeType.split('/')[1];
			    } else {
					extension = filename.substring(filename.lastIndexOf('.')+1, filename.length).toLowerCase();	
			    }
				
				var val = candidateExamItemID + '_' + timestamp + '_' + (i+1) + '.' + extension;
				ansFileNames = ansFileNames+','+val ;
			}		
			var previouslyUploadedFiles = $('#QuestionContainer').contents().find('#savedAnswerFileName').val();
			
			if(previouslyUploadedFiles != null && !(previouslyUploadedFiles === undefined) && previouslyUploadedFiles !=""){
				ansFileNames += ',' + previouslyUploadedFiles;
			}
		$('#QuestionContainer').contents().find('#answerfilename').val(ansFileNames.substring(1));
		$('[id^=UploadingprogressDiv]').css('display', 'none');
	}
	else
	{
		$('#QuestionContainer').contents().find('#answerfilename').val($('#QuestionContainer').contents().find('#savedAnswerFileName').val());
	}

	$('#QuestionContainer').contents().find('#saveEW').val('1');
	}
	$('#QuestionContainer').contents().find('#frmQues').trigger( "submit" ); //.submit();
  	return true;
}


function adjustHeight()
{
	var wHgt = $(window).height();
	var headerHgt = $('#header-top-inner').outerHeight(true);
	var hdrIfoDiv = $('#HdrInfoDiv').outerHeight(true);
	var footerDiv = $('#footer').outerHeight();
	var proHgt = $('.profile-timer').outerHeight();
	var userNH = $('.userN').outerHeight(true);
	var quesStatusH = $('.quesStatus').outerHeight(true);
	// var actHgt = [questionArea top + bottom padding] + [pallete bottom padding] + [pallete bottom margin]
	var actHgt = $('.palette .actions').outerHeight();
	var secHgt = $('.sections').is(':visible') ? $('.sections').outerHeight(true) : $('.nosections').outerHeight(true);
	
	secHgt = secHgt !== undefined ? secHgt : 0;
	hdrIfoDiv = hdrIfoDiv !== undefined ? hdrIfoDiv : 0;
	footerDiv = footerDiv !== undefined ? footerDiv : 0;
	proHgt = (proHgt === undefined ? 0 : proHgt);
	actHgt = (actHgt === undefined ? 0 : actHgt) + 25;
	userNH = (userNH === undefined ? 0 : userNH);
	quesStatusH = (quesStatusH === undefined ? 0 : quesStatusH);
	
	// frameHeight = windowHeight - headerHeight - [2 brs] - sectionHeight - [other adjustments]
	var frameHgt = wHgt - headerHgt - hdrIfoDiv - footerDiv - secHgt - 25 ;
	$('.main-holder .questions-area iframe, #instruction, #question, #profile').css({ height: frameHgt });
	$('#instruction, #question, #profile').css("overflow","auto");
	
	// questionAreaHeight = windowHeight - headerHeight - profileHeight - totalQuestionsHeight - palleteActionsHeight - [other adjustments]
	var qaHgt = wHgt - headerHgt - footerDiv - proHgt - userNH - quesStatusH - actHgt;
	$('.page-exam-instructions .palette .quick-ques').css({ height: qaHgt });

}
adjustHeight();


async function initCocoAPI()
{
	cocoSsd.load().then(function (loadedModel) {
		modelCoco = loadedModel;
	});
//cocoSsd.on('load',function (loadedModel) {
//	modelCoco = loadedModel;
//});
	video = document.querySelector("video#previewCam");
	
}

function showIdCard()
{
	$('#camPrcd').attr('disabled', true);	
	triggerMsgLoader('off');
	$('#faceMaskOverlay').hide();
	$("#capId img").hide();
	$("#capId img").attr('src', '');
	retakeIdc=true;
	uploadedCID=false;
	$('#imsg').hide();
	pbe=false;
	pBtnInterval=setInterval(proceedBtnEnable, 100);
	predictWebcam();
	
}

function predictWebcam() 
{
	if(retakeIdc)	
	{
   		modelCoco.detect(video).then(function (predictions) {
	    for (let n = 0; n < predictions.length; n++) {
	      if (predictions[n].score > 0.80) {
			console.log("outer : "+predictions[n].class);
	    	if(predictions[n].class=='book' || predictions[n].class=='microwave' || predictions[n].class=='refrigerator') 
	    	{
				retakeIdc=false;
				console.log("type : "+predictions[n].class);
		      	const highlighter = document.createElement('div');
		        highlighter.setAttribute('class', 'highlighter');
		        highlighter.style = 'left: 325px; top: 356px; width: 275px; height: 192px; position: absolute;';
		    
		l1=predictions[n].bbox[0];	
		t1=predictions[n].bbox[1];
		w1=predictions[n].bbox[2];	
		h1=predictions[n].bbox[3];
		        vidDiv.appendChild(highlighter);
		        children.push(highlighter);
		        
		        onPreviewLiveStreamIDCapture();
		        $('.highlighter').remove();
      	 	}//book
   		 }//loop
   	 	}// Call this function again to keep predicting when the browser is ready.
    	window.requestAnimationFrame(predictWebcam);
 	 });
  }
}

function onPreviewLiveStreamIDCapture()		
{		
	processImage('csidc',0,null,null,null);		
	csidcInterval = setInterval(ImgUpload, 100);		
}

function saveReportedItem(selectedClaimKey,selectedClaimText) {
document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError').style.display = 'none';
document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion').style.display = 'inline';
$('#inpSelectedClaimKey').val(selectedClaimKey);
    var item = {        
        fkCandidateExamID: document.getElementById("ceid").value ,
        fkCandidateExamItemID: document.getElementById('QuestionContainer').contentDocument.getElementById('candidateExamItemID').value,
        fkItemID: document.getElementById('QuestionContainer').contentDocument.getElementById('fkItemID').value,
        fkParentItemID: document.getElementById('QuestionContainer').contentDocument.getElementById('fkParentItemID') ? document.getElementById('QuestionContainer').contentDocument.getElementById('fkParentItemID').value : null,
        claimCode:selectedClaimKey,
        createdBy: document.getElementById("ci").value
    };

    $.ajax({
        url: '../exam/saveReportedItem',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(item)
    })
    .done(function(response) {             
        if (response === true) {        
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion').style.display = 'none';        
        document.getElementById('QuestionContainer').contentDocument.getElementById('divRIIcon').style.display = 'none';
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccess').style.display = 'inline'; 
        var spanElement = document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccessValue');				
		spanElement.textContent += ' ' + selectedClaimText;
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccessValue').style.display = 'inline';              
		        
    } else {       
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion').style.display = 'none';
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError').style.display = 'inline';
    }
    })
    .fail(function(jqXHR, textStatus) {        
       document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion').style.display = 'none';
       document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError').style.display = 'inline';
    });
}

//added css class for secured browser  faceMaskOverlay-superwise
document.addEventListener("DOMContentLoaded", function() {
            if (navigator.userAgent.search('MOSB') >= 0 && typeof js != "undefined") {
                var element = document.querySelector('#faceMaskOverlay');               
                element.classList.remove('faceMaskOverlay');               
                element.classList.add('faceMaskOverlay-candidate');
            }
        });
        
function saveReportedSubItem(subQIndex,fkCandidateExamID,fkCandidateExamItemID,fkItemID,fkParentItemID,selectedClaimKey,selectedClaimText) {
document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError' + subQIndex).style.display = 'none';
document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion' + subQIndex).style.display = 'inline';

    var item = {        
        fkCandidateExamID: fkCandidateExamID ,
        fkCandidateExamItemID: fkCandidateExamItemID,
        fkItemID: fkItemID,
        fkParentItemID: fkParentItemID ? fkParentItemID : null,
        claimCode:selectedClaimKey,
        createdBy: document.getElementById("ci").value
    };

    $.ajax({
        url: '../exam/saveReportedItem',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(item)
    })
    .done(function(response) {             
        if (response === true) {        
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion' + subQIndex).style.display = 'none';        
        document.getElementById('QuestionContainer').contentDocument.getElementById('divRIIcon' + subQIndex).style.display = 'none';
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccess' + subQIndex).style.display = 'inline'; 
        var spanElement = document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccessValue' + subQIndex);				
		spanElement.textContent += ' ' + selectedClaimText;
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportedItemSuccessValue' + subQIndex).style.display = 'inline';              
		        
    } else {       
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion' + subQIndex).style.display = 'none';
        document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError' + subQIndex).style.display = 'inline';
    }
    })
    .fail(function(jqXHR, textStatus) {        
       document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestion' + subQIndex).style.display = 'none';
       document.getElementById('QuestionContainer').contentDocument.getElementById('spanReportingQuestionError' + subQIndex).style.display = 'inline';
    });
}