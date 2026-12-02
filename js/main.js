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

  // Appointment form handler
  $('.form form').on('submit', function (e) {
    e.preventDefault();
    return false;
  });
});
