var form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value;
    var need = document.getElementById("need").value;
    var message = document.getElementById("message").value;

    var phone = "2347046345520";
    var text =
      "Hi Maxxo! I am " + name + ". I need: " + need + ". Details: " + message;
    var link = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);

    window.open(link, "_blank");
  });
}
