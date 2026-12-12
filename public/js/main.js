const form = document.getElementById('tuntematon');
const input = document.getElementById('code');
const button = form.querySelector('button');
const card = document.getElementById('xmasCard');
const card2 = document.getElementById('xmasCard2');
const title = document.getElementById('col-title');
const task = document.getElementById('col-task');
const range = document.getElementById('rangeBubble');
const range2 = document.getElementById('rangeBubble2');
const rangeValue2 = document.getElementById('rangeValue2');
const rangeValue = document.getElementById('rangeValue');

const form2 = document.getElementById('form2');
const con = document.querySelector('.con');
const card3 = document.getElementById('xmasCard3');

const form3 = document.getElementById('form3');
const answer1 = document.getElementById('answer1');
const answer2 = document.getElementById('answer2');
const answer3 = document.getElementById('answer3');
const button3 = form3.querySelector('button');
const con2 = document.querySelectorAll('.con2');
const xmasCollapse = document.getElementById('xmasCollapse');

range.addEventListener('input', () => {
    rangeValue.textContent = range.value;
    
});

range2.addEventListener('input', () => {
    rangeValue2.textContent = range2.value;
    
});




form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const answer = input.value;

    try {
        const response = await fetch('/api/data', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ answer: answer })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        showToast(data.message, data.correct);

        // if answer is correct
        if (data.correct) {
            input.disabled = true;
            button.disabled = true;
  
            card.classList.add('correct');
            card2.style.display = 'block';
        }

    } catch (error) {
        console.error('Error:', error);
    }
});


form2.addEventListener('submit', async (event) => {
    event.preventDefault();

    const count = Number(range.value);
    const unique = Number(range2.value);

    try {
        const response = await fetch('/api/data2', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                count: count,
                unique: unique
            })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        showToast(data.message, data.correct);

        if (data.correct) {
            range.disabled = true;
            range2.disabled = true;

            form2.querySelector('button').disabled = true;
            card2.classList.add('correct');
            con.classList.add('correct');

            card3.style.display = 'block';
        }

    } catch (error) {
        console.error('Error:', error);
    }
});


form3.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('/api/data3', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                answer1: answer1.value,
                answer2: answer2.value,
                answer3: answer3.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `Server error: ${response.status}`);
        }

        if (data.correct) {
            answer1.disabled = true;
            answer2.disabled = true;
            answer3.disabled = true;
            button3.disabled = true;

            card3.classList.add('correct');

            con2.forEach(element => {
                element.classList.add('correct');
            });

            const collapse = bootstrap.Collapse.getOrCreateInstance(xmasCollapse);

            document.getElementById('infoText').textContent = data.info;
            
            collapse.show();
        } else{
            showToast(data.message, data.correct);
        }

    } catch (error) {
        console.error('Error:', error);
    }
});

// green toast for correct answer and red for wrong 
function showToast(message, success) {
    const toastElement = document.getElementById('answerToast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;

    toastElement.classList.toggle('text-bg-success', success);
    toastElement.classList.toggle('text-bg-danger', !success);

    const toast = bootstrap.Toast.getOrCreateInstance(toastElement, {
        delay: 3000,
        autohide: true
    });

    toast.show();
}