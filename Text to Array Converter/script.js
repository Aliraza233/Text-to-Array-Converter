// function convert() {
//   const textList = document.getElementById('textList').value;
//   const quoteType = document.querySelector('input[name="quote"]:checked').value;
//   const lines = textList.trim().split('\n').filter(line => line !== "");

//   const quote = quoteType === "single" ? "'" : '"';
//   const array = lines.map(item => `${quote}${item.trim()}${quote}`);
  
//   const output = `[${array.join(', ')}]`;
//   document.getElementById('output').value = output;
// }

// function clearAll() {
//   document.getElementById('textList').value = '';
//   document.getElementById('output').value = '';
// }

// function convert() {
//   const textList = document.getElementById('textList').value;
//   const quoteType = document.querySelector('input[name="quote"]:checked').value;
//   const lines = textList.trim().split('\n').filter(line => line.trim() !== "");

//   const quote = quoteType === "single" ? "'" : '"';
//   const array = lines.map(item => `${quote}${item.trim()}${quote}`);

//   // Output 1: JavaScript array
//   document.getElementById('arrayOutput').value = `[${array.join(', ')}]`;

//   // Output 2: Comma delimited values
//   document.getElementById('commaOutput').value = lines.map(item => item.trim()).join(', ');
// }

// function clearAll() {
//   document.getElementById('textList').value = '';
//   document.getElementById('arrayOutput').value = '';
//   document.getElementById('commaOutput').value = '';
// }


function convert() {
  const textList = document.getElementById('textList').value;
  const quoteType = document.querySelector('input[name="quote"]:checked').value;
  const lines = textList.trim().split('\n').filter(line => line.trim() !== "");

  const quote = quoteType === "single" ? "'" : '"';
  const array = lines.map(item => `${quote}${item.trim()}${quote}`);

  // Output 1: JavaScript array
  document.getElementById('arrayOutput').value = `[${array.join(', ')}]`;

  // Output 2: Comma delimited values
  document.getElementById('commaOutput').value = lines.map(item => item.trim()).join(', ');
}

function clearAll() {
  document.getElementById('textList').value = '';
  document.getElementById('arrayOutput').value = '';
  document.getElementById('commaOutput').value = '';
  document.getElementById('copiedMessage').style.display = 'none';
}

function copyText(elementId) {
  const textArea = document.getElementById(elementId);
  textArea.select();
  textArea.setSelectionRange(0, 99999); // Mobile support

  navigator.clipboard.writeText(textArea.value)
    .then(() => {
      const msg = document.getElementById('copiedMessage');
      msg.style.display = 'block';
      setTimeout(() => {
        msg.style.display = 'none';
      }, 2000);
    })
    .catch(err => console.error('Copy failed', err));
}


