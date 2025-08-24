export function capitalizeFirstLetter(text: string) {
    console.log(text.charAt(0).toUpperCase() + text.slice(1).toLowerCase());
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}