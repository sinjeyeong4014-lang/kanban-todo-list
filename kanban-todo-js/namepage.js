const nameInput = document.querySelector("#name");
const startButton = document.querySelector(".start-btn");

const defaultplaceholder = "이름을 입력해 주세요";

startButton.addEventListener("click", () => {
  const userName = nameInput.value.trim();

  if (userName === "") {
    nameInput.placeholder = "이름을 입력해 주세요!!!!";
    nameInput.focus();
    return;
  }

  if (userName.length < 2) {
    nameInput.value = "";
    nameInput.placeholder = "이름은 2글자 이상 입력해 주세요!";
    nameInput.focus();
    return;
  }

  localStorage.setItem("userName", userName);

  window.location.href = "./board.html";
});

nameInput.addEventListener("input", () => {
  nameInput.placeholder = defaultplaceholder;
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startButton.click();
  }
});
