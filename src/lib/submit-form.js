// Tymczasowo: adres wysyłki formularzy nie jest znany, więc „wysyłka” tylko czeka sekundę (jak prototyp w Figmie).
// Formularze Contact i CourseContact używają tej funkcji, więc prawdziwe żądanie podmienia się tylko tutaj.
export const submitForm = () => new Promise((resolve) => setTimeout(resolve, 1000))
