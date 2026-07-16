$(document).ready(function () {
    // silder
    $('#hero-class').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        items: 1,
        dots: false,
        smartSpeed:1000,
        navText:["prev","next"],
        responsive: {
            0: {
                nav:false,
            },
            768:{
                nav:true
            },
        }
    })
    // Project slider
       $('#project-slider').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        dots: false,
        smartSpeed:1000,
        margin:24,
        navText:["prev","next"],
        responsive: {
            0: {
                
            },
            768: {
                
            },
            1140: {
                items: 2,
                center: true,
            },
        }
    })
});