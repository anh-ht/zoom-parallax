(function($){
  $(function(){
    var $container = $('.container');
    var $sticky = $container.find('.sticky');
    var $els = $sticky.find('.el');

    // Target scales matching the React/framer-motion version
    var targetScales = [4, 5, 6, 5, 6, 8, 9];

    var start = 0;
    var end = 1;

    function computeBounds(){
      var top = $container.offset().top;
      var height = $container.outerHeight();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      start = top;
      end = top + height - vh;
      if (end - start < 1) end = start + 1; // avoid divide-by-zero
    }

    function clamp(v, min, max){
      return Math.max(min, Math.min(max, v));
    }

    var ticking = false;
    function requestUpdate(){
      if (!ticking){
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    function update(){
      var scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      var progress = clamp((scrollY - start) / (end - start), 0, 1);

      $els.each(function(i, el){
        var target = targetScales[i] || 4;
        var scale = 1 + progress * (target - 1);
        el.style.transform = 'scale(' + scale.toFixed(5) + ')';
      });

      ticking = false;
    }

    computeBounds();
    update();

    $(window).on('scroll', requestUpdate);
    $(window).on('resize', function(){ computeBounds(); requestUpdate(); });
  });
})(jQuery);
