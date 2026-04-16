$(function () {

    "use strict";

    var loadProgress = 0;
    var progressInterval = null;
    var progressText = null;
    var progressBar = null;
    var progressDot = null;

    function updateLoader(value) {
        if (!progressText || !progressBar || !progressDot) {
            progressText = $('.preloader .progress-value');
            progressBar = $('.preloader .progress-bar');
            progressDot = $('.preloader .progress-dot');
        }
        var progress = Math.min(Math.max(value, 0), 100);
        progressText.text(progress + '%');
        progressBar.css('width', progress + '%');
        progressDot.css('left', progress + '%');
    }

    function startLoader() {
        progressInterval = setInterval(function () {
            if (loadProgress < 100) {
                loadProgress += 1;
                updateLoader(loadProgress);
            } else {
                clearInterval(progressInterval);
            }
        }, 1);
    }

    startLoader();

    //===== Prealoder

    $(window).on('load', function (event) {
        $('.preloader').delay(1000).fadeOut(100);
        var musicAudio = $('#page-music');
        if (musicAudio.length) {
            musicAudio[0].play().catch(function () {});
        }
    });


  //===== Sticky

    $(window).on('scroll', function (event) {
        var scroll = $(window).scrollTop();
        if (scroll < 20) {
            $(".header_navbar").removeClass("sticky");
        } else {
            $(".header_navbar").addClass("sticky");
        }
    });
    
    
    //===== Section Menu Active

    var scrollLink = $('.page-scroll');
    // Active link switching
    $(window).scroll(function () {
        var scrollbarLocation = $(this).scrollTop();

        scrollLink.each(function () {

            var sectionOffset = $(this.hash).offset().top - 73;

            if (sectionOffset <= scrollbarLocation) {
                $(this).parent().addClass('active');
                $(this).parent().siblings().removeClass('active');
            }
        });
    });

    //===== Home / About parallax scroll effect
    $(window).on('scroll', function () {
        var scrollTop = $(this).scrollTop();
        var homeHeight = $('#home').outerHeight();
        var aboutTop = $('#about').offset().top;
        var windowHeight = $(window).height();

        if (scrollTop < homeHeight) {
            var heroContentY = scrollTop * 0.08;
            var heroImageY = scrollTop * 0.18;
            var heroShapeY = scrollTop * 0.06;

            $('.header_hero_content').css('transform', 'translate3d(0,' + heroContentY + 'px,0)');
            $('.header_hero_image').css('transform', 'translate3d(0,' + heroImageY + 'px,0)');
            $('.header_hero_shape').css('transform', 'translate3d(0,' + heroShapeY + 'px,0)');
        }

        var aboutProgress = scrollTop - aboutTop + windowHeight * 0.5;
        if (aboutProgress > 0) {
            var aboutImageY = Math.min(aboutProgress * 0.12, 100);
            var aboutContentY = Math.min(aboutProgress * 0.06, 50);

            $('.about_image').css('transform', 'translate3d(0,' + aboutImageY + 'px,0)');
            $('.about_content').css('transform', 'translate3d(0,' + aboutContentY + 'px,0)');
        } else {
            $('.about_image').css('transform', 'translate3d(0,0,0)');
            $('.about_content').css('transform', 'translate3d(0,0,0)');
        }
    });
    
    
    //===== close navbar-collapse when a  clicked

    $(".navbar-nav a").on('click', function () {
        $(".navbar-collapse").removeClass("show");
    });

    $(".navbar-toggler").on('click', function () {
        $(this).toggleClass("active");
    });

    $(".navbar-nav a").on('click', function () {
        $(".navbar-toggler").removeClass('active');
    });    


    ///===== Progress Bar

    if ($('.progress_line').length) {
        $('.progress_line').appear(function () {
            var el = $(this);
            var percent = el.data('width');
            $(el).css('width', percent + '%');
        }, {
            accY: 0
        });
    }




    //===== Back to top

    // Show or hide the sticky footer button
    $(window).on('scroll', function (event) {
        if ($(this).scrollTop() > 600) {
            $('.back-to-top').fadeIn(200)
        } else {
            $('.back-to-top').fadeOut(200)
        }
    });


    //Animate the scroll to yop
    $('.back-to-top').on('click', function (event) {
        event.preventDefault();

        $('html, body').animate({
            scrollTop: 0,
        }, 1500);
    });


});
