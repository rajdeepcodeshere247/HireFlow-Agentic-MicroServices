const https = require('https');

https.get('https://wandbox.org/api/list.json', (res) => {
  let output = '';
  res.on('data', (d) => output += d);
  res.on('end', () => {
    const list = JSON.parse(output);
    console.log("C++:", list.filter(c => c.language === 'C++').map(c => c.name).slice(0, 3));
    console.log("C:", list.filter(c => c.language === 'C').map(c => c.name).slice(0, 3));
    console.log("Python:", list.filter(c => c.language === 'Python').map(c => c.name));
    console.log("Java:", list.filter(c => c.language === 'Java').map(c => c.name).slice(0, 3));
    console.log("JavaScript:", list.filter(c => c.language === 'JavaScript').map(c => c.name).slice(0, 3));
  });
});
