$(document).ready(function(){
	$('div[id^=MMplayer_]').each(function(e){
		$(this).attr('data-ready',false);
		$(this).data('ready',false);
		if($(this).data('medialoadonready'))
		{
			initPlayer($(this));
			$(this).attr('data-ready',true);
			$(this).data('ready',true);
			$(this).on('destroy', function(event) { 
				destroy($(this));
			});
		}		
		else
		{			
			$(this).on('initPlayer', function(event) { 
				if(!$(this).data('ready'))
				{
					initPlayer($(this),event);
					$(this).attr('data-ready',true);
					$(this).data('ready',true);
				}
			});

		}
	});	
});
function initPlayer(player,event)
{				
	if($(player).data('mediatype')=='audio')
	{		
		if($(player).data('mediamode')=='exam')   // Exam Audio Type
		{			
/*			$(player).html('<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer"></div><div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-audio exam playerdiv" role="application" aria-label="media player">	<div class="jp-type-single">		<div class="jp-gui jp-interface">			<div class="jp-controls">				<button class="jp-play" role="button" tabindex="0">					play				</button>			</div>			<div class="jp-progress">					<div class="jp-play-bar">					</div>			</div>			<div class="jp-time-holder">				<div class="jp-current-time" role="timer" aria-label="time">				&nbsp;</div>				<div class="jp-duration" role="timer" aria-label="duration">				&nbsp;</div>			</div>		</div>		<div class="jp-details">			<div class="jp-title" aria-label="title">			&nbsp;</div>		</div>		<div class="jp-no-solution">			<span>Update Required</span>			To play the media you will need to either update your browser to a recent version or update your Flash plugin.		</div>	</div></div>');*/
            $(player).html('<video-js id="oes_'+$(player).attr('id')+'" class="video-js vjs-default-skin" controls preload="auto" >' +
                              '<source src="'+$(player).data('mediaurl')+'" type="audio/mp3">' +
                              '<p class="vjs-no-js">To view this video please enable JavaScript, and consider upgrading to a web browser that <a href="https://videojs.com/html5-video-support/" target="_blank">supports HTML5 video</a></p>' +
                          '</video-js>');
                          
             var audioPlayerId = "oes_"+$(player).attr('id');           	
             var audioPlayerInstance = videojs(audioPlayerId);
              $('.video-js').addClass('always-visible-controls');          

              if($('#itype').val() === 'MM') 
              {
              	playerForMMAudio(audioPlayerInstance);
              }
              else{    
                       
		           audioPlayerInstance.on('play', function() 
		           {
		                 console.log('inside play');
		            });

		            // Ended event listener
		           audioPlayerInstance.on('ended', function() {
		                console.log('inside end');
		                 $("#AudioOk").prop('disabled',false);
				         $("#AudioNotOk").prop('disabled',false);
		             });
            	}
              var title = $(player).data('mediatitle');
         
                  audioPlayerInstance.ready(function() {
                  var player = this;
                  // to disable seekBar for mouse and touch,so that we can not forward or reverse audio
                  player.controlBar.progressControl.seekBar.off('mousedown');
                  player.controlBar.progressControl.seekBar.off('touchstart');
                  player.controlBar.progressControl.disable();
                  
                  // to remove volume control
                  var volumeControl = $(player.controlBar.volumePanel.el());
                  volumeControl.hide();
                  
                  // to remove the full-screen control
                  player.controlBar.fullscreenToggle.hide();
                  
                  if (title && title.trim() !== '')
                  {
	                  // Create a custom title component
	                  var customTitleComponent = $('<div></div>').addClass('custom-title-component');
	                  var titleText = $('<div></div>').addClass('title-text').text(title);
	                  $(customTitleComponent).append(titleText);
	                  // Add the custom title component to the player
	                  $('#' + audioPlayerId).append(customTitleComponent);
                  }
                   
                  
                    });        
		}
		else if($(player).data('mediamode')=='open') // Exam Audio Type Question wise Analysis
		{
		
			/*$(player).html('<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer"></div><div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-audio open playerdiv" role="application" aria-label="media player">	<div class="jp-type-single">		<div class="jp-gui jp-interface">			<div class="jp-controls">				<button class="jp-play" role="button" tabindex="0">					play				</button>				<button class="jp-stop" role="button" tabindex="0">					stop				</button>			</div>			<div class="jp-progress">				<div class="jp-play-bar"></div>				</div>			<div class="jp-volume-controls">				<button class="jp-volume-max" role="button" tabindex="0">					max volume				</button>				<div class="jp-volume-bar">					<div class="jp-volume-bar-value"></div>				</div>			</div>			<div class="jp-time-holder">				<div class="jp-current-time" role="timer" aria-label="time">&nbsp;</div>				<div class="jp-duration" role="timer" aria-label="duration">&nbsp;</div>							</div>		</div>		<div class="jp-details">			<div class="jp-title" aria-label="title">&nbsp;</div>		</div>		<div class="jp-no-solution">			<span>Update Required</span>			To play the media you will need to either update your browser to a recent version or update your <a href="http://get.adobe.com/flashplayer/" target="_blank">Flash plugin</a>.		</div>	</div></div>');*/
			
			  $(player).html('<video-js id="oes_'+$(player).attr('id')+'" class="video-js  vjs-default-skin vjs-matrix video-js" controls preload="auto">' +
                              '<source src="'+$(player).data('mediaurl')+'" type="audio/mp3">' +
                              '<p class="vjs-no-js">To view this video please enable JavaScript, and consider upgrading to a web browser that <a href="https://videojs.com/html5-video-support/" target="_blank">supports HTML5 video</a></p>' +
                          '</video-js>');
                          
            var audioPlayerId = "oes_"+$(player).attr('id');           	
          
             var audioPlayerInstance = videojs(audioPlayerId);
         //    audioPlayerInstance.controls(true);
             $('.video-js').addClass('always-visible-controls');
                       
                  var restartButton = audioPlayerInstance.controlBar.addChild('button');
                  restartButton.el().innerHTML = '<i class="fas fa-redo-alt"></i>';     
                  restartButton.addClass('vjs-restart-button');
      

    restartButton.on('click', function () {
      audioPlayerInstance.currentTime(0); // Reset the video to the beginning
      audioPlayerInstance.play(); // Start playing the video
    });   
            
             // Play event listener
           audioPlayerInstance.on('play', function() 
           {
                 console.log('inside play');
            });

            // Ended event listener
           audioPlayerInstance.on('ended', function() {
                console.log('inside end');
                 $("#AudioOk").prop('disabled',false);
		         $("#AudioNotOk").prop('disabled',false);
             });
             
              var title = $(player).data('mediatitle');
              
                  audioPlayerInstance.ready(function() {
                  var player = this;
                  // to disable seekBar for mouse and touch,so that we can not forward or reverse audio
                  player.controlBar.progressControl.seekBar.off('mousedown');
                  player.controlBar.progressControl.seekBar.off('touchstart');
                  player.controlBar.progressControl.disable();
                  
                  
                  // to remove the full-screen control
                  player.controlBar.fullscreenToggle.hide();
                  
                  if (title && title.trim() !== '')
                  {
                  // Create a custom title component
                  var customTitleComponent = $('<div></div>').addClass('custom-title-component');
                  var titleText = $('<div></div>').addClass('title-text').text(title);         
                  $(customTitleComponent).append(titleText);
                  // Add the custom title component to the player
                  $('#' + audioPlayerId).append(customTitleComponent);
                  }
                  
                    }); 
                     
                          
		}	
		else if($(player).data('mediamode')=='success')
		{
			$(player).html('<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer clearfix"></div> <div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-audio clearfix" role="application" aria-label="      media player"> <div class="jp-type-single"> <div class="jp-gui jp-interface"> <div class="jp-controls"> <button class="jp-play" role="button" tabindex="0">play</button> </div> <div class="jp-progress"> <div class="jp-play-bar"> <div class="playhead"></div> </div> </div>  </div> <div class="jp-no-solution"> <span>Update Required</span> To play the media you will need to either update your browser to a recent version or update your <a href="http://get.adobe.com/flashplayer/" target="_blank">Flash plugin</a>. </div> </div> </div>');
		}
	
	}
	else if($(player).data('mediatype')=='video')              //--------------------->Exam Type video 
	{
		if($(player).data('mediamode')=='exam')
		{	
//			 $(player).html('<div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-video exam playerdiv" role="application" aria-label="media player">	<div class="jp-type-single">		<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer"></div>		<div class="jp-gui">						<div class="jp-interface">				<div class="jp-controls">					<button class="jp-play" role="button" tabindex="0">play</button>				</div>									<div class="jp-toggles">					<button class="jp-full-screen" role="button" tabindex="0">full screen</button>				</div>				<div class="jp-progress">										<div class="jp-play-bar"></div>									</div>				<div class="jp-time-holder">				<div class="jp-current-time" role="timer" aria-label="time">&nbsp;</div>				<div class="jp-duration" role="timer" aria-label="duration">&nbsp;</div>				</div>			</div></div>			<div class="jp-details">				<div class="jp-title" aria-label="title">&nbsp;</div>			</div>							<div class="jp-no-solution">			<span>Update Required</span>			To play the media you will need to either update your browser to a recent version or update your Flash plugin.		</div>	</div></div>');
             $(player).html('<video-js id="oes_'+$(player).attr('id')+'" class="video-js vjs-default-skin" controls preload="auto">' +
                              '<source src="'+$(player).data('mediaurl')+'" type="video/mp4">' +
                              '<p class="vjs-no-js">To view this video please enable JavaScript, and consider upgrading to a web browser that <a href="https://videojs.com/html5-video-support/" target="_blank">supports HTML5 video</a></p>' +
                          '</video-js>');
             console.log($(player).data('mediaurl'));
                          
             var videoPlayerId = "oes_"+$(player).attr('id');           	
             var videoPlayerInstance = videojs(videoPlayerId); 
             var title = $(player).data('mediatitle');
             $('.video-js').addClass('always-visible-controls');
             $('.video-js').addClass('vjs-icon-placeholder');
             
             videoPlayerInstance.ready(function() {
             	 var player = this;
             	 
	             player.controlBar.removeChild('PictureInPictureToggle'); 
	             player.controlBar.removeChild('VolumeMenuButton'); 
	             $('.video-js').removeClass('always-visible-controls');        
	             
	             //player.controlBar.progressControl.seekBar.off('mousedown');
	             //player.controlBar.progressControl.seekBar.off('touchstart');
	             player.controlBar.progressControl.disable();
	                  
	             // to remove the full-screen control
	             player.controlBar.fullscreenToggle.hide();   
	                                 
       		 });
       		 
       		 videoPlayerInstance.on('pause', function() {
				$('.vjs-big-play-button').show();
			 });
			 videoPlayerInstance.on('play', function() {
				$('.vjs-big-play-button').hide();
			 });
       		 
			 if($('#itype').val() === 'MM') {
	              	playerForMMAudio(videoPlayerInstance);
	              	
	         } else {
	            					 
		             // Started event listener
		              videoPlayerInstance.on('play', function() {
		                 console.log('inside play');
		              });
		              
		              /*videoPlayerInstance.on('pause', function() {
						    videoPlayerInstance.currentTime(0);
						    videoPlayerInstance.play();
					  });*/

		             // Ended event listener
		             videoPlayerInstance.on('ended', function() {
		                console.log('inside end');
		             });  
		      }
		      
		      if (title && title.trim() !== '')  {
	             
	                  // Create a custom title component
	                  var customTitleComponent = $('<div></div>').addClass('custom-title-component');
	                  
	                  var titleText = $('<div></div>').addClass('title-text').text(title);
	                  
	                  $(customTitleComponent).append(titleText);
	                  // Add the custom title component to the player
	                  $('#' + $(player).attr('id')).append(customTitleComponent);
	                  customTitleComponent.css("background-color", "lightgray"); 
	                  /*customTitleComponent.css("max-width", "96.67%");*/
	                  
	                  customTitleComponent.css("border", "groove");
                 }          
		           
		}
		
		
		else if($(player).data('mediamode')=='open')  //--------------> Question Wise Analysis Type Video
		{
		 $(player).html('<video-js id="oes_'+$(player).attr('id')+'" class="video-js vjs-default-skin" controls preload="auto">' +
                         '<source src="'+$(player).data('mediaurl')+'" type="video/mp4">' +
                         '<p class="vjs-no-js">To view this video please enable JavaScript, and consider upgrading to a web browser that <a href="https://videojs.com/html5-video-support/" target="_blank">supports HTML5 video</a></p>' +
                         '</video-js>');
                          console.log($(player).data('mediaurl'));
                          
             var videoPlayerId = "oes_"+$(player).attr('id');           	
             var videoPlayerInstance = videojs(videoPlayerId); 
             videoPlayerInstance.controlBar.removeChild('PictureInPictureToggle');
        
             console.log("--------------------------"+videoPlayerInstance);        
                  
                  var restartButton = videoPlayerInstance.controlBar.addChild('button');
                  restartButton.el().innerHTML = '<i class="fas fa-redo-alt"></i>';     
                  restartButton.addClass('vjs-restart-button'); // Optionally, you can add a custom class for styling

    restartButton.on('click', function () {
      videoPlayerInstance.currentTime(0); // Reset the video to the beginning
      videoPlayerInstance.play(); // Start playing the video
    });   
		/*	$(player).html('<div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-video open playerdiv" role="application" aria-label="media player">	<div class="jp-type-single">		<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer"></div>		<div class="jp-gui">						<div class="jp-interface">				<div class="jp-progress">					<div class="jp-play-bar"></div>					</div>				<div class="jp-current-time" role="timer" aria-label="time">&nbsp;</div>				<div class="jp-duration" role="timer" aria-label="duration">&nbsp;</div>				<div class="jp-controls-holder">					<div class="jp-controls">						<button class="jp-play" role="button" tabindex="0">play</button>						<button class="jp-stop" role="button" tabindex="0">stop</button>					</div>					<div class="jp-volume-controls">						<button class="jp-mute" role="button" tabindex="0">mute</button>						<button class="jp-volume-max" role="button" tabindex="0">max volume</button>						<div class="jp-volume-bar">							<div class="jp-volume-bar-value"></div>						</div>					</div>					<div class="jp-toggles">												<button class="jp-full-screen" role="button" tabindex="0">full screen</button>					</div>				</div>				<div class="jp-details">					<div class="jp-title" aria-label="title">&nbsp;</div>				</div>			</div>		</div>		<div class="jp-no-solution">			<span>Update Required</span>			To play the media you will need to either update your browser to a recent version or update your Flash plugin.		</div>	</div></div>');*/
		}
		else if($(player).data('mediamode')=='success')
		{			
			$(player).html('<div id="jp_container_'+$(player).attr('id').replace('MMplayer_','')+'" class="jp-video jp-video-360p" role="application" aria-label="media player"> 	<div class="jp-type-single"> 		<div id="oes_'+$(player).attr('id')+'" class="jp-jplayer"></div> 		<div class="jp-gui"> 						<div class="jp-interface"> 				<div class="jp-progress"> 					<div class="jp-play-bar"> <div class="playhead"></div> </div> </div> <div class="jp-controls-holder"> <div class="jp-controls"> <button class="ic-timeline jp-play" role="button" tabindex="0">play</button> </div> <div class="jp-toggles">  <button class="jp-full-screen" role="button" tabindex="0">full screen</button> </div> </div>  </div> </div> <div class="jp-no-solution"> <span>Update Required</span> To play the media you will need to either update your browser to a recent version or update your <a href="http://get.adobe.com/flashplayer/" target="_blank">Flash plugin</a>. </div> </div> </div>');
		}

	}
}
function play()
{
	$(this).jPlayer("pauseOthers", 0);	
	if($(this).parents('div[id^=MMplayer_]').data('mediamode')=='success' && $(this).parents('div[id^=MMplayer_]').data('mediatype')=='video')
	{		
		$(this).jPlayer({autohide : { restored : true }});
	}	
}
function end()
{
	$(this).jPlayer("destroy");	
	initPlayer($(this).parents('div[id^=MMplayer_]'));
}
function destroy(player)
{
	if($(player).data('mediatype')=='audio')
	{
		$('#' + 'oes_' + $(player).attr('id')).jPlayer("destroy");	
		$('#' + 'oes_' + $(player).attr('id')).remove();
	}
	if($(player).data('mediatype')=='video')
	{
		$('#' + 'jp_container_' + $(player).attr('id').replace('MMplayer_','')).jPlayer("destroy");	
		$('#' + 'jp_container_' + $(player).attr('id').replace('MMplayer_','')).remove();
	}
	$(player).data('ready',false);
	$(this).attr('data-ready',false);		
}

