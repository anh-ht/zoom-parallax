(function($){
  $(function(){
    // ----- Sticky hero crossfade -----
    var $hero = $('.hero');
    var $heroSlides = $hero.find('.hero-slide'); // 3 slides stacked
    var heroStart = 0;
    var heroEnd = 1; // updated in computeBounds

    // ----- Parallax zoom section -----
    var $container = $('.container.parallax');
    var $sticky = $container.find('.sticky');
    var $els = $sticky.find('.el');
    var targetScales = [4, 5, 6, 5, 6, 8, 9];
    var paraStart = 0;
    var paraEnd = 1;

    function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

    function computeBounds(){
      // Hero spans 300vh -> progress 0..1 across that height
      var heroTop = $hero.offset().top;
      var heroHeight = $hero.outerHeight();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      heroStart = heroTop;
      heroEnd = heroTop + heroHeight - vh;
      if (heroEnd - heroStart < 1) heroEnd = heroStart + 1;

      // Parallax section
      var top = $container.offset().top;
      var height = $container.outerHeight();
      paraStart = top;
      paraEnd = top + height - vh;
      if (paraEnd - paraStart < 1) paraEnd = paraStart + 1;
    }

    function renderHero(progress){
      // Divide into 3 equal ranges: [0, 1/3], [1/3, 2/3], [2/3, 1]
      var per = progress;
      var a = clamp(1 - per * 3, 0, 1);           // slide 1 fades 1->0 across first third
      var b = clamp(Math.min(per * 3, (1 - Math.abs(per - 1/3) * 3)), 0, 1); // mid emphasis
      var cStart = 2/3;
      var c = clamp((per - cStart) * 3, 0, 1);    // slide 3 fades 0->1 in last third

      // Simpler crossfade: compute local segment and blend
      if (per < 1/3){
        var t = clamp(per / (1/3), 0, 1);
        $heroSlides.eq(0).css({opacity: 1 - t, transform: 'scale(' + (1 + t*0.05).toFixed(4) + ')'});
        $heroSlides.eq(1).css({opacity: t,     transform: 'scale(' + (1 + (1-t)*0.05).toFixed(4) + ')'});
        $heroSlides.eq(2).css({opacity: 0,     transform: 'scale(1)'});
      } else if (per < 2/3){
        var t2 = clamp((per - 1/3) / (1/3), 0, 1);
        $heroSlides.eq(0).css({opacity: 0,     transform: 'scale(1)'});
        $heroSlides.eq(1).css({opacity: 1 - t2,transform: 'scale(' + (1 + t2*0.05).toFixed(4) + ')'});
        $heroSlides.eq(2).css({opacity: t2,    transform: 'scale(' + (1 + (1-t2)*0.05).toFixed(4) + ')'});
      } else {
        $heroSlides.eq(0).css({opacity: 0, transform: 'scale(1)'});
        $heroSlides.eq(1).css({opacity: 0, transform: 'scale(1)'});
        $heroSlides.eq(2).css({opacity: 1, transform: 'scale(1.05)'});
      }
    }

    function renderParallax(progress){
      $els.each(function(i, el){
        var target = targetScales[i] || 4;
        var scale = 1 + progress * (target - 1);
        el.style.transform = 'scale(' + scale.toFixed(5) + ')';
      });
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

      // Hero progress
      var heroProgress = clamp((scrollY - heroStart) / (heroEnd - heroStart), 0, 1);
      renderHero(heroProgress);

      // Parallax progress
      var paraProgress = clamp((scrollY - paraStart) / (paraEnd - paraStart), 0, 1);
      renderParallax(paraProgress);

      ticking = false;
    }

    computeBounds();
    update();

    $(window).on('scroll', requestUpdate);
    $(window).on('resize', function(){ computeBounds(); requestUpdate(); });
  });
})(jQuery);
