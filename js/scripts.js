/*!
    * Start Bootstrap - Creative v6.0.1 (https://startbootstrap.com/themes/creative)
    * Copyright 2013-2020 Start Bootstrap
    * Licensed under MIT (https://github.com/BlackrockDigital/startbootstrap-creative/blob/master/LICENSE)
    */
    (function($) {
  "use strict"; // Start of use strict

  // Smooth scrolling using jQuery easing
  $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function() {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      if (target.length) {
        $('html, body').animate({
          scrollTop: (target.offset().top - 72)
        }, 1000, "easeInOutExpo");
        return false;
      }
    }
  });

  // Closes responsive menu when a scroll trigger link is clicked
  $('.js-scroll-trigger').click(function() {
    $('.navbar-collapse').collapse('hide');
  });

  // Activate scrollspy to add active class to navbar items on scroll
  $('body').scrollspy({
    target: '#mainNav',
    offset: 75
  });

  // Collapse Navbar
  var navbarCollapse = function() {
    if ($("#mainNav").offset().top > 100) {
      $("#mainNav").addClass("navbar-scrolled");
    } else {
      $("#mainNav").removeClass("navbar-scrolled");
    }
  };
  // Collapse now if page is not at top
  navbarCollapse();
  // Collapse the navbar when page is scrolled
  $(window).scroll(navbarCollapse);

  // Magnific popup calls — exclude live external links
  $('#portfolio').magnificPopup({
    delegate: 'a:not(.portfolio-box--link)',
    type: 'image',
    tLoading: 'Loading image #%curr%...',
    mainClass: 'mfp-img-mobile',
    gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0, 1]
    },
    image: {
      tError: '<a href="%url%">The image #%curr%</a> could not be loaded.'
    },
    // Power BI cards (a.mfp-iframe) open as interactive embeds in the same gallery
    iframe: {
      markup: '<div class="mfp-embed">' +
        '<div class="mfp-iframe-scaler">' +
        '<div class="mfp-close"></div>' +
        '<iframe class="mfp-iframe" frameborder="0" allowfullscreen></iframe>' +
        '</div>' +
        '<div class="mfp-embed-bar"><div class="mfp-title"></div></div>' +
        '</div>'
    },
    callbacks: {
      markupParse: function(template, values, item) {
        if (item.type !== 'iframe') { return; }
        var title = item.el.attr('data-title') || '';
        var bar = $('<div>')
          .append($('<span class="mfp-embed-name">').text(title))
          .append($('<a class="mfp-embed-open" target="_blank" rel="noopener">')
            .attr('href', item.src)
            .html('Open in new tab <i class="fas fa-external-link-alt"></i>'));
        values.title = bar.html();
        template.find('iframe').attr('title', title);
      }
    }
  });

  // On phones the lightbox is too small to read a report, so let the card's own
  // link open Power BI full screen, where pinch-zoom and landscape work
  var phoneScreen = '(pointer: coarse) and (max-width: 767px), (pointer: coarse) and (max-height: 500px)';
  $('.portfolio-box--embed').on('click', function(e) {
    if (window.matchMedia(phoneScreen).matches) { e.stopPropagation(); }
  });

  // Case study lightbox — hero + gallery cards share one gallery
  $('#casestudy').magnificPopup({
    delegate: 'a.casestudy-hero, a.casestudy-card',
    type: 'image',
    tLoading: 'Loading image #%curr%...',
    mainClass: 'mfp-img-mobile',
    gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0, 1]
    },
    image: {
      tError: '<a href="%url%">The image #%curr%</a> could not be loaded.'
    }
  });

})(jQuery); // End of use strict
