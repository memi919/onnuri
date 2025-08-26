$(function () {
    // $('.navmenu').mouseenter(function () {
    //     $('.menuB > li > ul').stop().slideDown(150);
    //     $('.menubg').stop().slideDown(150);
    // });

    // $('.navmenu').mouseleave(function () {
    //     $('.menuB > li > ul').stop().slideUp(150);
    //     $('.menubg').stop().slideUp(150);
    // });
 $('.menuB > li').mouseenter(function () {
        $('.menuB > li > ul').stop().slideDown(150);
        $('.menubg').stop().slideDown(150);
    });

    // navmenu 전체에서 마우스가 벗어났을 때 닫기
    $('.navmenu').mouseleave(function () {
        $('.menuB > li > ul').stop().slideUp(150);
        $('.menubg').stop().slideUp(150);
    });
});
