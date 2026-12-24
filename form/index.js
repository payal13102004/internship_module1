function WhatsAppsend() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    var send = "Name: " + name +
               "\nEmail: " + email +
               "\nMessage: " + message;

    var url = "https://wa.me/919023989431?text=" + encodeURIComponent(send);

    window.open(url, "_blank");
}