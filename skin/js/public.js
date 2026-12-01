$(document).ready(function(){
	
//  棣栭爜鍜ㄨ鍒囨彌
//	鍒濆鍖�
	$("#contact li").eq(1).css("float","right");
   
//  鍜ㄨ鍒囨崲
	
	for(var i = 0;i<$("#contact li").length;i++){
		
		$("#contact li").eq(0).click(function(){
			
			$(this).removeClass("active");
			$("#contact li").eq(1).addClass("active1");
			$("#contact form").eq(0).css("display","block");
			$("#contact form").eq(1).css("display","none");
			
		})
		$("#contact li").eq(1).click(function(){
			
			$(this).removeClass("active1");
			$("#contact li").eq(0).addClass("active");
			$("#contact form").eq(1).css("display","block");
			$("#contact form").eq(0).css("display","none");
		})
		
	}
   
//  棣栭〉鏂囩珷瀵艰埅鍒囨崲
	for(var i = 0;i<$("#news li").length;i++){
		
		$("#news li").eq(i).click(function(){
			
			$(this).addClass("active");
			$(this).siblings().removeClass("active");
			
			
			$("#news .style").eq($(this).index()).addClass("active");
			$("#news .style").eq($(this).index()).siblings().removeClass("active");
			
		})
		
	}
    
// 鎵嬫満绔垏鎹㈠鑸�
	$("#hanbaoBtn").click(function(){
		
		$("#whole").animate({left:"4.18rem"});
		$("#mNav").animate({left:"0rem"});
		
	})
	$("#mNav .active").click(function(){
		
		$("#whole").animate({left:"0rem"});
		$("#mNav").animate({left:"-4.18rem"});
		
	})
    
// 	鎵嬫満绔簳閮ㄦ樉绀轰笌闅愯棌
	$("#ground").click(function(){
		
		$("#wechat").slideToggle();
		
	})
	$("#closeBtn").click(function(){
		
		$("#wechat").slideUp();
		
	})
	
	var w = document.body.clientWidth;
	if(w>1300){
		
		$(function(){
		    var index = $.cookie('index');
			if(typeof (index)!="undefined"){
			    $($("#nav a")[index]).css({
			    	backgroundColor:"#f88812",
			    	color:"#fff"
			    });
			}else{
				$($("#nav a")[0]).css({
			    	backgroundColor:"#f88812",
			    	color:"#fff"
			    });
			}
	        $("#nav a").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',liIndex, { expires: 7, path: '/' });
			});
			
	      
	       	$(".packageCon .style").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',2, { expires: 7, path: '/' });
			});
	       
        	$("#newsCon .style:first a").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',5, { expires: 7, path: '/' });
			});
			$("#newsCon .style:last a").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',4, { expires: 7, path: '/' });
			});
			$("#newsCon .style:nth-child(2) a").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',3, { expires: 7, path: '/' });
			});
			$(".package a").click(function(){
				var liIndex=$("#nav a").index(this);
				$.cookie('index',2, { expires: 7, path: '/' });
			});
			
	    });
		
	}else{
		$(function(){
		    var index = $.cookie('index');
			if(typeof (index)!="undefined"){
			    $($("#mNav li")[index]).css("background","#e17b0f");
			}else{
				$($("#mNav li")[0]).css("background","#e17b0f");
			}
	        $("#mNav li").click(function(){
				var liIndex=$("#mNav li").index(this);
				$.cookie('index',liIndex, { expires: 7, path: '/' });
			});
	    });
	}
	
	
})