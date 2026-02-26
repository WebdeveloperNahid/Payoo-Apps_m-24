document.getElementById("btn-login").addEventListener("click", function () {
  const inputMobaileNumber = document.getElementById("input-mobaile");
  const mobaileNumber = inputMobaileNumber.value;
  // console.log(mobaileNumber);

  const inputPinNumber = document.getElementById("input-pin");
  const pinNumber = inputPinNumber.value;
  // console.log(pinNumber);

  if (mobaileNumber == "01757234194" && pinNumber == "1234") {
    // alert("login successfull");
    window.location.assign("/home.html");
  } else {
    alert("login field");
    return;
  }
});
