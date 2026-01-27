let str = "hi my name is dev singh";

// vowel count only
/*function vowels(str ='devsingh') {
  let vowelCount = 0;
  let vowels ="aeiou"

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase()) ) {
      vowelCount += 1;
    }
  }
  return vowelCount;
}
console.log(vowels(str));*/

// count with elements

/*function vowelCount(str ="jgkdfkgkfbfdjbnAAAEEEeeee") {
  let vowelobject = {};
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      if (vowelobject[str[i]]) {
        vowelobject[str[i]] += 1;
      } else vowelobject[str[i]] = 1;
    }
  }
  return vowelobject;
}
console.log(vowelCount());*/

// another method
function vowelCount(str ="jgkdfkgkfbfdjbnAAAEEEeeee") {
  let vowelobject = {};
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      vowelobject[str[i]]=(vowelobject[str[i]] ||0) +1
    }
  }
  return vowelobject;
}
console.log(vowelCount(str));
