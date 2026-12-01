function footerbtn02(a, b) {
    if (navigator.userAgent.match(/(iPhone|iPod|iPad);?/i)) { //鍖哄垎iPhone璁惧
        window.getSelection().removeAllRanges(); //杩欐浠ｇ爜蹇呴』鏀惧湪鍓嶉潰鍚﹀垯鏃犳晥
        var Url2 = document.getElementById("weChatNum1"); //瑕佸鍒舵枃瀛楃殑鑺傜偣
        var range = document.createRange();
        // 閫変腑闇€瑕佸鍒剁殑鑺傜偣
        range.selectNode(Url2);
        // 鎵ц閫変腑鍏冪礌
        window.getSelection().addRange(range);
        // 鎵ц copy 鎿嶄綔
        var successful = document.execCommand('copy');
        document.getElementById("modal-white").style.display = "block";

        // 绉婚櫎閫変腑鐨勫厓绱�
        window.getSelection().removeAllRanges();
    } else {
        var Url2 = document.getElementById("weChatNum2"); //瑕佸鍒舵枃瀛楃殑鑺傜偣
        Url2.select(); // 閫夋嫨瀵硅薄
        document.execCommand("copy"); // 鎵ц娴忚鍣ㄥ鍒跺懡浠�
        document.getElementById("modal-white").style.display = "block";
    }
}

function footerbtn01(a, b, c) {
    if(c=='--' || c=='鏃�'){
        footerbtn02('渚ф爮','寰俊澶嶅埗');
        return false;
    }
    location.href = 'tel:' + c;
}

function quweixin() {
    document.getElementById('modal-white').style.display = 'none';
    location.href = "weixin://";
}

function wxxclose() {
    document.getElementById('modal-white').style.display = 'none';
}