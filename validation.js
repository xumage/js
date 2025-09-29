function validation() {
    const form = document.querySelector(".form");
    const fields = Array.from(document.querySelectorAll(".form__field"));
    const mainError = document.querySelector(".empty-error");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const errors = {
            valueMissing: "Заполните все поля",
            patternMismatch: "Введите значения по шаблону",
            minLength: (min) => `Минимум символов: ${min}`,
            maxLength: (max) => `Максимум символов: ${max}`,
        };

        let hasError = false;
        mainError.textContent = "";

        fields.forEach((item) => {
            const input = item.querySelector(".form__input");
            const error = item.querySelector(".form__error");
            if (error) error.textContent = "";

            const isRequired = input.hasAttribute("required");
            const value = input.value.trim();

            if (isRequired && input.validity.valueMissing) {
                mainError.textContent = errors.valueMissing;
                input.classList.add("field__error");
                hasError = true;
                return;
            }

            if (value !== "" && input.validity.patternMismatch) {
                error.textContent = errors.patternMismatch;
                input.classList.add("field__error");
                hasError = true;
                return;
            }

            const minAttr = input.getAttribute("minlength");
            const maxAttr = input.getAttribute("maxLength");

            if (value !== "" && minAttr) {
                const min = parseInt(minAttr, 10);
                if (value.length < min) {
                    error.textContent = errors.minLength(min);
                    input.classList.add("field__error");
                    hasError = true;
                    return;
                }
            }

            if (value !== "" && maxAttr) {
                const max = parseInt(maxAttr, 10);
                if (value.length > max) {
                    error.textContent = errors.maxLength(max);
                    input.classList.add("field__error");
                    hasError = true;
                    return;
                }
            }
        });

        if (!hasError) {
            console.log("Форма отправлена");
            // form.submit(); // если нужно реальное отправление
        }
    });

    form.addEventListener("focusin", (e) => {
        const target = e.target;
        if (!target.classList || !target.classList.contains("form__input")) return;
        target.classList.remove("field__error");
        const err = target.closest(".form__field")?.querySelector(".form__error");
        if (err) err.textContent = "";
        mainError.textContent = "";
    });
}

validation();
