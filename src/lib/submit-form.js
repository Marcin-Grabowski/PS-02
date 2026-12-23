// Temporary: the form endpoint is not known, so "sending" just waits a second (like the Figma prototype). All contact
// forms use this function, so the real request is swapped in only here.
export const submitForm = () => new Promise((resolve) => setTimeout(resolve, 1000))
