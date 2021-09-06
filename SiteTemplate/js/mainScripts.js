//#region Add Active Class

function AddActiveClass(params) {
  var parameters = params.split(",");

  parameters.forEach((param) => {
    $(param).toggleClass("active");
  });
}

//#endregion

//#region scroll windows for images That move

$(window).scroll(function () {
  if (
    $(".scroll-div").offset().top + 200 <=
    $(window).scrollTop() + $(window).height()
  ) {
    $(".scroll-div").addClass("active");
  }

  if (
    $(".scroll-div").offset().top + 150 >=
    $(window).scrollTop() + $(window).height()
  ) {
    $(".scroll-div").removeClass("active");
  }

  if (
    $(".scroll-div-two").offset().top + 200 <=
    $(window).scrollTop() + $(window).height()
  ) {
    $(".scroll-div-two").addClass("active");
  }

  if (
    $(".scroll-div-two").offset().top + 150 >=
    $(window).scrollTop() + $(window).height()
  ) {
    $(".scroll-div-two").removeClass("active");
  }
});

//#endregion
