//State
let currentStep = 1;
const person = {
  name: "",
  email: "",
  topics: [],
};
const nameEle = document.querySelector("#name");
const emailEle = document.querySelector("#email");
const continueBtnEle = document.querySelector(".continue-btn");
const allStepEle = document.querySelectorAll(".step-content");
const formEle = document.querySelector("form");
const currentStepNumberEle = document.querySelector(".current-step-number");
const allDotsEle = document.querySelectorAll(".dot");
const optionsEle = document.querySelector(".options");
const summaryNameEle = document.querySelector(".summary-name");
const summaryEmailEle = document.querySelector(".summary-email");
const topicsListEle = document.querySelector(".topics-list");

formEle.addEventListener("submit", handleFormSubmit);

optionsEle.addEventListener("change", handleOptionChange);

//Business logic

function addTopicToTheList(topicName) {
  person.topics = [...person.topics, topicName];
}

function removeTopicFromTheList(topicName) {
  person.topics = person.topics.filter((topic) => topic !== topicName);
}

function getFormData() {
  const formData = new FormData(formEle);
  const name = formData.get("name");
  const email = formData.get("email");

  updatePersonalInfo(name, email);
}

function updatePersonalInfo(name, email) {
  person.name = name;
  person.email = email;
}

function goToNextStep() {
  currentStep += 1;
}

//Update UI

function renderTopics() {
  topicsListEle.innerHTML = "";
  person.topics.forEach((topic) => createTopicElement(topic));
}

function displaySummary() {
  summaryNameEle.textContent = person.name;
  summaryEmailEle.textContent = person.email;
  renderTopics();
}

function createTopicElement(topic) {
  topicsListEle.insertAdjacentHTML("beforeend", `<li>${topic}</li>`);
}

function displayCurrentStep() {
  allStepEle.forEach((step) => step.classList.add("hidden"));

  const currentStepEle = document.querySelector(
    `.step-content[data-step="${currentStep}"]`
  );
  currentStepEle.classList.remove("hidden");
}

function updateCurrentDot() {
  allDotsEle.forEach((dot) => dot.classList.remove("active-dot"));
  const currentDotEle = document.querySelector(
    `.dot[data-dot="${currentStep}"]`
  );
  currentDotEle.classList.add("active-dot");
}

function updateCurrentStepNumber() {
  currentStepNumberEle.textContent = currentStep;
}

function displaySuccessMessage() {
  alert("You have registered successfully ✅");
}

//Flow of the App

function handleOptionChange(e) {
  const target = e.target;
  console.log(target.checked);
  if (!target.value) return;

  if (target.checked) {
    console.log(target.value);

    addTopicToTheList(target.value);
  } else {
    console.log(target.value);

    removeTopicFromTheList(target.value);
  }
}

function handleFormSubmit(e) {
  e.preventDefault();

  if (currentStep === 3) {
    displaySuccessMessage();
    return;
  }

  if (currentStep === 2 && person.topics.length === 0) {
    return;
  }

  if (currentStep === 1) {
    getFormData();
  }

  if (currentStep === 2) {
    displaySummary();
  }

  goToNextStep();
  updateUI();
}

function updateUI() {
  displayCurrentStep();
  updateCurrentDot();
  updateCurrentStepNumber();
}

function init() {
  updateUI();
}

init();
