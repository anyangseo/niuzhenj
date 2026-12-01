/*
 
 * 17绱犳潗vip寤虹珯涓撳尯妯″潡浠ｇ爜
 * 璇﹀敖淇℃伅璇风湅瀹樼綉锛歨ttp://www.17sucai.com/pins/vip
 *
 * Copyright , 娓╁窞鏄撶珯缃戠粶绉戞妧鏈夐檺鍏徃鐗堟潈鎵€鏈�
 * 鍥剧墖涓嶈兘鍟嗙敤锛屼唬鐮佸彲鍟嗙敤銆�
 
 * 璇峰皧閲嶅師鍒涳紝鏈粡鍏佽璇峰嬁杞浇銆�
 * 鍦ㄤ繚鐣欑増鏉冪殑鍓嶆彁涓嬪彲搴旂敤浜庝釜浜烘垨鍟嗕笟鐢ㄩ€�
 
*/

$(function() {
	//PC绔紶鏍囨诞鍔ㄥ睍绀哄瓙瀵艰埅
	$(".nav ul li").hover(
		function() {
			$(this).children('').next().stop(true, true).delay(300).slideDown(400);
		},
		function() {
			$(this).children('').next().stop(true, true).delay(300).slideUp(400);
		}
	);
	//鐐瑰嚮閫愭笎灞曞紑绉诲姩绔鑸�
	$(".a_js").click(
		function() {
			$(".a_txt").stop(true, false).delay(0).animate({
				width: "100%",
				height: "100%"
			}, 0);
			$(".a_txt").find(".div1").stop(true, false).delay(0).animate({
				opacity: "0.9"
			}, 500);
			$(".a_txt").find(".div2").stop(true, false).delay(0).animate({
				opacity: "1"
			}, 500);
			$(".a_txt").find(".div3").stop(true, false).delay(0).animate({
				right: "0"
			}, 500);
		}
	)
	//鐐瑰嚮鍏抽棴锛岄€愭笎闅愯棌
	$(".a_closed").click(
		function() {
			$(".a_txt").stop(true, false).delay(500).animate({
				width: "0",
				height: "0"
			}, 0);
			$(".a_txt").find(".div1").stop(true, false).delay(0).animate({
				opacity: "0"
			}, 500);
			$(".a_txt").find(".div2").stop(true, false).delay(0).animate({
				opacity: "0"
			}, 500);
			$(".a_txt").find(".div3").stop(true, false).delay(0).animate({
				right: "-80%"
			}, 500);
		}
	)
	//鐐瑰嚮椤剁骇鑿滃崟灞曞紑鍏抽棴瀛愬鑸�
	$('.div3 ul li').click(function() {
		$('.a_txt2:visible').slideUp().prev().removeClass('a_js2_on');
		var subnav = $(this).find('.a_txt2');
		console.log(subnav.is(':hidden'))
		if(subnav.is(':hidden')) {
			subnav.slideDown().prev().addClass('a_js2_on');
		} else {
			subnav.slideUp().prev().removeClass('a_js2_on');
		};
	})

});