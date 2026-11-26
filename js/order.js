'use strict';
/**
 * Місія 05 — учнівський файл. Це НЕ готове рішення.
 * Місія 04 (фільтри) вже працює у js/app.js.
 * Перевірка кількості написана учнем.
 * TODO-В: підсумок і стани форми.
 */
const orderForm = document.getElementById('orderForm');
const studentNameInput = document.getElementById('studentName');
const studentClassInput = document.getElementById('studentClass');
const selectedDishInput = document.getElementById('selectedDish');
const quantityInput = document.getElementById('quantity');
const orderPrice = document.getElementById('orderPrice');
const orderSummary = document.getElementById('orderSummary');
let selectedDish = null;
function isValidQuantity(value) {
    const str = String(value).trim();
    if (str === '') return false;
    const num = Number(str);
    return Number.isInteger(num) && num >= 1 && num <= 5;
}
function selectDish(dish) {
    selectedDish = dish;
    selectedDishInput.value = dish.name;
    orderPrice.textContent = `Ціна за порцію: ${dish.price} грн`;
    setFieldError('selectedDish', '');
    resetConfirmation();
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const error = document.getElementById(({ studentName: 'nameError', studentClass: 'classError', selectedDish: 'dishError', quantity: 'quantityError' })[fieldId]);
    input.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
}
function validateOrder() {
    let isValid = true;

    if (studentNameInput.value.trim().length < 2) {
        setFieldError('studentName', "Введіть ім'я (мінімум 2 символи).");
        isValid = false;
    }
    else {
        setFieldError('studentName', '');
    }

    if (!studentClassInput.value) {
        setFieldError('studentClass', 'Оберіть клас зі списку.');
        isValid = false;
    }
    else {
        setFieldError('studentClass', '');
    }

    if (!selectedDish) {
        setFieldError('selectedDish', 'Оберіть страву в меню.');
        isValid = false;
    }
    else {
        setFieldError('selectedDish', '');
    }

    if (!isValidQuantity(quantityInput.value)) {
        setFieldError('quantity', 'Вкажіть ціле число від 1 до 5.');
        isValid = false;
    }
    else {
        setFieldError('quantity', '');
    }

    return isValid;
}
function calculateTotal() {
    return selectedDish.price * Number(quantityInput.value);
}
function resetConfirmation() {
    orderSummary.hidden = true;
    orderSummary.textContent = '';
}
orderForm.addEventListener('input', resetConfirmation);
orderForm.addEventListener('change', resetConfirmation);
orderForm.addEventListener('submit', event => {
    event.preventDefault();
    orderSummary.hidden = true;
    if (!validateOrder())
        return;
    const total = calculateTotal();
    orderSummary.textContent = `Дані перевірено. Навчальне замовлення сформовано. Замовлення не надіслано. Загальна вартість: ${total} грн.`;
    orderSummary.hidden = false;
});
window.CanteenOrder = { selectDish, isValidQuantity };
