function AddActiveClass(params) {
  var parameters = params.split(",");

  parameters.forEach((param) => {
    $(param).toggleClass("active");
  });
}
