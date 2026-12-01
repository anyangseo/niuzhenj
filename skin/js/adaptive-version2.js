//杩欐js鐨勬渶鍚庨潰鏈変袱涓弬鏁拌寰楄璁剧疆锛屼竴涓负璁捐绋垮疄闄呭搴︼紝涓€涓负鍒朵綔绋挎渶澶у搴︼紝渚嬪璁捐绋夸负750锛屾渶澶у搴︿负750锛屽垯涓�(750,750)
!function(e, t) {
    function n() {
        var n = l.getBoundingClientRect().width;
        t = t || 540,
        n > t && (n = t);
        var i = 100 * n / e;
        r.innerHTML = "html{font-size:" + i + "px;}"
    }
    var i, d = document,
    o = window,
    l = d.documentElement,
    r = document.createElement("style");
    if (l.firstElementChild) l.firstElementChild.appendChild(r);
    else {
        var a = d.createElement("div");
        a.appendChild(r),
        d.write(a.innerHTML),
        a = null
    }
    n(),
    o.addEventListener("resize",
    function() {
        clearTimeout(i),
        i = setTimeout(n, 300)
    },
    !1),
    o.addEventListener("pageshow",
    function(e) {
        e.persisted && (clearTimeout(i), i = setTimeout(n, 300))
    },
    !1),
    "complete" === d.readyState ? d.body.style.fontSize = "16px": d.addEventListener("DOMContentLoaded",
    function(e) {
        d.body.style.fontSize = "16px"
    },
    !1)
} (640, 640);


			//璇曠鎴愬姛妗堜緥鍒囨崲
			var swiper1 = new Swiper('.case-swiper', {
				pagination: '.swiper-pagination',
				autoplay: true,
				loop: true,
				pagination: {
					el: '.swiper-pagination',
				}
			});		