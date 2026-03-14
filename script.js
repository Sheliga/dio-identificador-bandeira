const form = document.getElementById('card-form');
const cardNumberInput = document.getElementById('card-number');
const resultBox = document.getElementById('result');
const clearBtn = document.getElementById('clear-btn');

const cardPatterns = [
  { brand: 'Visa', regex: /^4\d{12}(\d{3})?(\d{3})?$/ },
  { brand: 'MasterCard', regex: /^(5[1-5]\d{14}|2(2[2-9]\d{12}|[3-6]\d{13}|7([01]\d{12}|20\d{12})))$/ },
  { brand: 'American Express', regex: /^3[47]\d{13}$/ },
  { brand: 'Diners Club', regex: /^3(0[0-5]|[68]\d)\d{11}$/ },
  { brand: 'Discover', regex: /^(6011\d{12}|65\d{14}|64[4-9]\d{13}|622(12[6-9]|1[3-9]\d|[2-8]\d{2}|9([01]\d|2[0-5]))\d{10})$/ },
  { brand: 'JCB', regex: /^(2131|1800)\d{11}|35\d{14}$/ },
  { brand: 'Hipercard', regex: /^(606282\d{10}(\d{3})?|3841\d{15})$/ },
  {
    brand: 'Elo',
    regex: /^(4011(78|79)\d{10}|431274\d{10}|438935\d{10}|451416\d{10}|457393\d{10}|45763(1|2)\d{10}|504175\d{10}|506(699|7[0-6]\d)\d{10}|509\d{14}|627780\d{10}|636297\d{10}|636368\d{10}|650(0(3[1-3]|3[5-9]|4\d|5[0-1])|4(0[5-9]|1\d|2[0-8]|3\d)|5(0\d|1\d|2[1-9]|3\d|4\d|5\d|6\d|7\d|8\d|9\d)|7(0\d|1\d|2[0-7]))\d{10}|6516(5[2-9]|6\d|7\d)\d{10}|6550\d{12})$/
  },
  { brand: 'Aura', regex: /^50\d{14,17}$/ }
];

function sanitizeCardNumber(value) {
  return value.replace(/\D/g, '');
}

function formatCardNumber(value) {
  return sanitizeCardNumber(value)
    .slice(0, 19)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function detectCardBrand(cardNumber) {
  const match = cardPatterns.find((pattern) => pattern.regex.test(cardNumber));
  return match ? match.brand : null;
}

function isValidLuhn(cardNumber) {
  let sum = 0;
  let shouldDouble = false;

  for (let index = cardNumber.length - 1; index >= 0; index -= 1) {
    let digit = Number(cardNumber[index]);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function renderResult({ success, title, lines }) {
  resultBox.className = `result ${success ? 'success' : 'error'}`;
  resultBox.innerHTML = `
    <h2 class="result-title">${title}</h2>
    ${lines.map((line) => `<p>${line}</p>`).join('')}
  `;
  resultBox.classList.remove('hidden');
}

function clearResult() {
  resultBox.className = 'result hidden';
  resultBox.innerHTML = '';
}

cardNumberInput.addEventListener('input', (event) => {
  event.target.value = formatCardNumber(event.target.value);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const rawValue = cardNumberInput.value;
  const cardNumber = sanitizeCardNumber(rawValue);

  if (!cardNumber) {
    renderResult({
      success: false,
      title: 'Entrada inválida',
      lines: ['Informe um número de cartão para continuar.']
    });
    return;
  }

  if (cardNumber.length < 13 || cardNumber.length > 19) {
    renderResult({
      success: false,
      title: 'Tamanho inválido',
      lines: ['O cartão deve ter entre 13 e 19 dígitos.']
    });
    return;
  }

  const brand = detectCardBrand(cardNumber);

  if (!brand) {
    renderResult({
      success: false,
      title: 'Bandeira não identificada',
      lines: [
        'O número informado não corresponde às regras das bandeiras suportadas.'
      ]
    });
    return;
  }

  const luhn = isValidLuhn(cardNumber);

  renderResult({
    success: true,
    title: 'Cartão identificado com sucesso',
    lines: [
      `Bandeira detectada: <strong>${brand}</strong>`,
      `Número analisado: <span class="code">${formatCardNumber(cardNumber)}</span>`,
      `Validação de Luhn: <strong>${luhn ? 'válida' : 'inválida'}</strong>`
    ]
  });
});

clearBtn.addEventListener('click', () => {
  form.reset();
  clearResult();
  cardNumberInput.focus();
});
