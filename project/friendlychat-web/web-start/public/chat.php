<?php
    $flag = strpos($_SERVER["HTTP_REFERER"], "test200315.quv.kr");
    if ($flag != false){
        echo "<script>
            window.location.replace('http://hubeen.kr:8888/');
        </script>";
    }else{
        echo "<script>
            window.location.replace('https://test200315.quv.kr/5');
        </script>";
    }

?>
