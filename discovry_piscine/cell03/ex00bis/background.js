$(function () {
  $("#change-bg-btn").on("click", function () {
    const color = "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    $("body").css("background-color", color);
  });
});
