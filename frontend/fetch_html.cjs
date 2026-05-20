const fs = require('fs');
const https = require('https');
const path = require('path');

const screens = {
  'Login': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1MTg0NGEzZjMwODgwMzM4NTczZjU3MDlhNTJlEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'LiveFeed': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzRmMTYwYTk3YzVlZjRhNzg5ZDIxMzQ1ZGM1MjlhMTEwEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'CaseHistory': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Q2ODZkZTgwZTZhNjRlYjM4MGNkOTBhNmQ2ZWNmNDE1EgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'AnalysisResult': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzJmMGY5MzMxYzkyZTRkNGNhYTljZmE5NzIzNGNhNjM5EgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'ReportPreview': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1MTViYjUxOGRjNjQwOTI1YzBmMzM4MTlmZDIzEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'Settings': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzhkMmQwMzUyM2Q0NzRlYTNhZGFlYjEzNzA5NTc3NThkEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'Calibration': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzlhYjdkNTMxYTZkNTQ1NDk4ZWY2N2Q1ZmJjYjMzOWM5EgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'BatchMonitor': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzgyY2FhMzhkOTQxYjRmODE4ODE0OTEzNzA3Yzk1MjUxEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'RiskScore': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzc5MWM5ZWZlMGQ3MzQ1MzZiNDgxYjMzMDE3YTBiZDBlEgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086',
  'ManualComparison': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzU0MDliYmUxNjM3MTQ2MGE5MDY4NTE3NWNhOTFiM2U2EgsSBxDerqHkhBwYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTM4ODM0Nzk5OTQzNjk3MzQ0Mg&filename=&opi=89354086'
};

const outputDir = path.join(__dirname, 'stitch_html');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

for (const [name, url] of Object.entries(screens)) {
  const req = https.get(url, (res) => {
    let html = '';
    res.on('data', chunk => html += chunk);
    res.on('end', () => {
      fs.writeFileSync(path.join(outputDir, `${name}.html`), html);
      console.log(`Downloaded ${name}.html`);
    });
  });
  req.on('error', e => console.error(e));
}
