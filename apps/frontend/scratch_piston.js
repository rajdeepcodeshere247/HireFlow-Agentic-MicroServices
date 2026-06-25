const https = require('https');

https.get('https://emkc.org/api/v2/piston/runtimes', (resp) => {
  let data = '';
  resp.on('data', (chunk) => { data += chunk; });
  resp.on('end', () => {
    const runtimes = JSON.parse(data);
    const cpp = runtimes.find(r => r.language === 'c++');
    const python = runtimes.find(r => r.language === 'python');
    const java = runtimes.find(r => r.language === 'java');
    const javascript = runtimes.find(r => r.language === 'javascript');
    console.log("C++:", cpp);
    console.log("Python:", python);
    console.log("Java:", java);
    console.log("JS:", javascript);
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});
