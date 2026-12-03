import '../styles/mobile-splash.css';

const MOBILE_AGREEMENT_KEY = 'mobileAgreementAccepted';

if (sessionStorage.getItem(MOBILE_AGREEMENT_KEY)) {
  window.location.replace('mobile-main.html');
}

document.addEventListener('DOMContentLoaded', () => {
  const checkbox = document.getElementById('agreementCheckbox');
  const enterSiteLink = document.getElementById('enterSiteLink');
  const warningMessage = document.getElementById('warningMessage');
  if (!checkbox || !enterSiteLink || !warningMessage) return;

  const warningMessages = [
    'click the checkbox. or else',
    'CLICK IT.',
    'ur not getting away!',
    'not so fast buster',
    'hey!!',
    'click. the box.',
    "you're not escaping!",
    'hold on there, buddy-o',
  ];
  let currentMessageIndex = 0;

  enterSiteLink.addEventListener('click', (event) => {
    if (!checkbox.checked) {
      event.preventDefault();
      warningMessage.textContent = warningMessages[currentMessageIndex];
      warningMessage.style.display = 'block';
      currentMessageIndex = (currentMessageIndex + 1) % warningMessages.length;
    } else {
      sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
      warningMessage.style.display = 'none';
      window.location.href = 'mobile-main.html';
    }
  });
});
