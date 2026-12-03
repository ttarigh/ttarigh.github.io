import '../styles/mobile-main.css';

const isMobile =
  window.innerWidth <= 767 ||
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (isMobile && !sessionStorage.getItem('mobileAgreementAccepted')) {
  window.location.replace('mobile-splash.html');
}
