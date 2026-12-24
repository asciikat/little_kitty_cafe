// Family sharing is opt-in. Ordinary visits keep using the original local save.
window.LKC_FAMILY_AVAILABLE = true;
const cafeParams = new URLSearchParams(location.search);
if (cafeParams.has('kid') || cafeParams.get('family') === '1' || /^#cafe-[a-z0-9]+$/i.test(location.hash)) {
  window.LKC_FIREBASE = {
    apiKey: "AIzaSyAv7-M-dnGKhfChCBRXjXDnrBo25bNTgA4",
    authDomain: "littlekittycafe.firebaseapp.com",
    projectId: "littlekittycafe",
    appId: "1:154964467880:web:b3ae61c8cfc818e812629d"
  };
}
