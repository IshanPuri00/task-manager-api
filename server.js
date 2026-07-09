const express = require('express');
const app = express();
app.use(express.json());

let tasks = [];

// Fashion-themed landing page
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VELOUR — Contemporary Fashion</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      background: #f7f4f0;
      color: #1a1a1a;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 28px 60px;
      border-bottom: 1px solid #e0dcd5;
      background: #fffdfb;
    }
    .logo {
      font-size: 24px;
      letter-spacing: 6px;
      font-weight: bold;
    }
    nav a {
      margin-left: 32px;
      text-decoration: none;
      color: #1a1a1a;
      font-size: 14px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .hero {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      text-align: center;
      padding: 120px 20px 100px;
      background: linear-gradient(180deg, #fffdfb 0%, #f2ece3 100%);
    }
    .hero p.eyebrow {
      letter-spacing: 4px;
      text-transform: uppercase;
      font-size: 12px;
      color: #a08c6f;
      margin-bottom: 20px;
    }
    .hero h1 {
      font-size: 56px;
      font-weight: 400;
      max-width: 700px;
      line-height: 1.2;
      margin-bottom: 24px;
    }
    .hero p.sub {
      max-width: 480px;
      color: #555;
      font-size: 16px;
      margin-bottom: 36px;
    }
    .btn {
      background: #1a1a1a;
      color: #fff;
      padding: 14px 36px;
      text-transform: uppercase;
      letter-spacing: 2px;
      font-size: 13px;
      border: none;
      cursor: pointer;
    }
    .collection {
      padding: 80px 60px;
    }
    .collection h2 {
      text-align: center;
      font-weight: 400;
      font-size: 32px;
      margin-bottom: 50px;
      letter-spacing: 1px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 30px;
      max-width: 1100px;
      margin: 0 auto;
    }
    .card {
      background: #fff;
      border: 1px solid #eee6db;
      padding: 30px 20px;
      text-align: center;
      transition: transform 0.2s ease;
    }
    .card:hover { transform: translateY(-6px); }
    .swatch {
      width: 100%;
      height: 220px;
      margin-bottom: 20px;
      border-radius: 2px;
    }
    .s1 { background: #cbb89d; }
    .s2 { background: #8f9779; }
    .s3 { background: #b6484d; }
    .s4 { background: #4a4a4a; }
    .card h3 {
      font-weight: 400;
      font-size: 17px;
      margin-bottom: 6px;
    }
    .card p {
      font-size: 14px;
      color: #999;
    }
    footer {
      text-align: center;
      padding: 40px;
      font-size: 13px;
      color: #999;
      border-top: 1px solid #e0dcd5;
    }
    .badge {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #1a1a1a;
      color: #fff;
      font-size: 11px;
      padding: 8px 14px;
      border-radius: 20px;
      letter-spacing: 1px;
      opacity: 0.85;
    }
  </style>
</head>
<body>
  <header>
    <div class="logo">VELOUR</div>
    <nav>
      <a href="#">Women</a>
      <a href="#">Men</a>
      <a href="#">Accessories</a>
      <a href="/tasks">API</a>
    </nav>
  </header>

  <section class="hero">
    <p class="eyebrow">Autumn / Winter Collection</p>
    <h1>Quiet luxury, tailored for the everyday.</h1>
    <p class="sub">Considered pieces cut from natural fibers, designed to outlast the season and the trend.</p>
    <button class="btn">Explore the Collection</button>
  </section>

  <section class="collection">
    <h2>New Arrivals</h2>
    <div class="grid">
      <div class="card">
        <div class="swatch s1"></div>
        <h3>Wool Overcoat</h3>
        <p>Camel · Tailored Fit</p>
      </div>
      <div class="card">
        <div class="swatch s2"></div>
        <h3>Linen Trousers</h3>
        <p>Olive · Relaxed Fit</p>
      </div>
      <div class="card">
        <div class="swatch s3"></div>
        <h3>Silk Blouse</h3>
        <p>Brick · Classic Fit</p>
      </div>
      <div class="card">
        <div class="swatch s4"></div>
        <h3>Cashmere Sweater</h3>
        <p>Charcoal · Oversized</p>
      </div>
    </div>
  </section>

  <footer>
    &copy; 2026 VELOUR. Deployed via Jenkins &amp; Docker on AWS.
  </footer>

  <div class="badge">● Live from EC2</div>
</body>
</html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const task = { id: Date.now(), ...req.body };
  tasks.push(task);
  res.status(201).json(task);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});