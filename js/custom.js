// NAVIGATION - TAB/MOBILE VIEW
$('.nav-menu-icon').click(function(){
    $("html").toggleClass("menu-open");
});
$('.menu-open .nav-menu-icon:before').click(function(){
    $("html").removeClass("menu-open");
});
$('.close-ico-mob').click(function(){
    $("html").removeClass("menu-open");
});

