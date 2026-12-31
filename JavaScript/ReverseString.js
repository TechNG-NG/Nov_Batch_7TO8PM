function reverseString(text) {
  let reversed = "";

  for (let i = text.length - 1; i >= 0; i--) {
    reversed += text[i];
  }

  return reversed;
}

function countOccurrences(text, searchText) {
  if (searchText.length === 0) {
    return 0;
  }

  let count = 0;

  for (let i = 0; i <= text.length - searchText.length; i++) {
    let matches = true;

    for (let j = 0; j < searchText.length; j++) {
      if (text[i + j] !== searchText[j]) {
        matches = false;
        break;
      }
    }

    if (matches) {
      count++;
    }
  }

  return count;
}

const input = "Hello world";
console.log(reverseString(input));

const searchText = "l";
console.log(`"${searchText}" occurs ${countOccurrences(input, searchText)} times.`);
