let timeoutid:Timer;

function createRandomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function showNotification(message:string,classlist:string) {
  // inspired from https://www.w3schools.com/howto/howto_js_snackbar.asp
  // Get the snackbar DIV
  const x = document.getElementById("snackbar");
  if (null != x) {
    const elem = document.createElement("div");
    elem.classList.value = classlist;
    elem.id=createRandomId();
    elem.innerText=message
    x.appendChild(elem)
    setTimeout(function(){document.getElementById(elem.id)?.remove();}, 3000);
    // Add the "show" class to DIV
    x.className = "show";
    clearTimeout(timeoutid)
    // After 3 seconds, remove the show class from DIV
    timeoutid = setTimeout(function(){ x.className = x.className.replace("show", "")}, 3000);
  }
}

export function showError(message:string) {
  showNotification(message,'notification is-danger')
}

export function showSuccess(message:string) {
  showNotification(message,'notification is-success')
}