export function setMessage(
    el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    message: string,
) {
    el.setCustomValidity(message);
}

export function clearMessage(
    el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
) {
    el.setCustomValidity("");
}
