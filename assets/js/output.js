document.addEventListener('DOMContentLoaded', function () {
  initSwipers();

  function initSwipers(selector = "[data-swiper]") {
    let swipers = document.querySelectorAll(selector);
    swipers.forEach((swiper) => {
      // get options
      let optionsData = swiper.dataset.swiper
        ? JSON.parse(swiper.dataset.swiper)
        : {};
      // init
      new Swiper(swiper, optionsData);
    });
  }

  

});

jQuery(document).ready(function($) {

  $("[data-open]").click((ev) => {
    const el = $(ev.currentTarget),
      className = el.data("open"),
      content = $(el.data("target")),
      scrollbar = el.data("scrollbar");

    if (content.length > 0) {
      content.addClass(className);

      if (!scrollbar && scrollbar === undefined) {
        $("html").addClass("overflow-hidden");
      }
    }
  });

  $("[data-toggle-class]").click((ev) => {
    const el = $(ev.currentTarget);
    const className = el.data("toggleClass");
    const content = $(el.data("target"));
    const scrollbar = el.data("scrollbar");

    if (content.length > 0) {
      content.toggleClass(className);

      if (!scrollbar && scrollbar !== undefined) {
        $("html").toggleClass("overflow-hidden");
      }
    }
  });

  // Close Element
  $("[data-close]").click((ev) => {
    const el = $(ev.currentTarget),
      className = el.data("close"),
      content = $(el.data("target"));

    if (content.length > 0) {
      content.removeClass(className);

      setTimeout(() => {
        $("html").removeClass("overflow-hidden");
      }, 300);
    }
  });

  
  // Collapse
  $('[data-toggle="collapse"]').click((ev) => {
    ev.preventDefault();

    const el = $(ev.currentTarget),
      parent = el.parent(),
      content = el.next();

    if (!parent.hasClass("open")) {
      if (el.attr("data-parent")) {
        $(el.attr("data-parent"))
          .children()
          .each((index, el) => {
            $(el).removeClass("open").children().last().removeAttr("style");
          });
      }

      parent.addClass("open");
      content.css({ maxHeight: content[0].scrollHeight });
    } else {
      parent.removeClass("open");
      content.removeAttr("style");
    }
  });

  // Collapse Opened
  $('[data-toggle="collapse"]').each((index, collapse) => {
    const parent = $(collapse).parent();
    if (parent.hasClass("active")) {
      const content = $(collapse).next();

      setTimeout(() => {
        content.css({ maxHeight: content[0].scrollHeight });
        parent.removeClass("active").addClass("open");
      }, 300);
    }
  })
  });