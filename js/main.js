$(function () {
  // Scroll reveal using IntersectionObserver
  var $reveals = $('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $reveals.each(function () {
      io.observe(this);
    });
  } else {
    $reveals.addClass('in');
  }

  // Smooth scroll for anchor links
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this).attr('href');
    if (target && target.length > 1 && $(target).length) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: $(target).offset().top
      }, 400);
    }
  });

  // Mobile 3-dots menu toggle
  var $menuToggle = $('.menu-toggle');
  var $mobileMenu = $('#mobile-menu');

  function closeMobileMenu() {
    $mobileMenu.removeClass('open').attr('hidden', true);
    $menuToggle.attr('aria-expanded', 'false');
  }

  $menuToggle.on('click', function (e) {
    e.stopPropagation();
    var isOpen = $mobileMenu.hasClass('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      $mobileMenu.addClass('open').removeAttr('hidden');
      $menuToggle.attr('aria-expanded', 'true');
    }
  });

  $mobileMenu.on('click', 'a', function () {
    closeMobileMenu();
  });

  $(document).on('click', function (e) {
    if ($mobileMenu.hasClass('open') && !$(e.target).closest('.nav').length) {
      closeMobileMenu();
    }
  });

  // Header scroll shadow
  var $nav = $('.nav');
  $(window).on('scroll', function () {
    $nav.toggleClass('scrolled', $(this).scrollTop() > 12);
  }).trigger('scroll');

  // Appointment form handler
  $('.form form').on('submit', function (e) {
    e.preventDefault();
    return false;
  });
});
