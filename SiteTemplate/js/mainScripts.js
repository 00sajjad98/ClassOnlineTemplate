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

//#region Night mode and light mode

function darkmode() {
  $("body").addClass("night-mode");
  localStorage.setItem("webTheme", "dark");
}

function lightmode() {
  $("body").removeClass("night-mode");
  localStorage.setItem("webTheme", "light");
}

if (localStorage.getItem("webTheme") == "dark") {
  console.log("dark");
  darkmode();
  $("#WebTheme").prop("checked", true);
} else {
  lightmode();
  $("#WebTheme").prop("checked", false);
}

$("#WebTheme").change(function () {
  if ($(this).prop("checked")) {
    darkmode();
  } else {
    lightmode();
  }
});

//#endregion Night mode and light mode
