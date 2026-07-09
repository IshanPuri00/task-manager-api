const express = require('express');
const app = express();
app.use(express.json());

let tasks = [];

// Bold fast-fashion landing page
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ISHAAN VERSE — Fashion Forward</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      background: #fff;
      color: #111;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 50px;
      background: #111;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .logo {
      font-size: 26px;
      font-weight: 900;
      letter-spacing: 2px;
      color: #fff;
    }
    .logo span { color: #ff2d55; }
    nav a {
      margin-left: 28px;
      text-decoration: none;
      color: #eee;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    nav a:hover { color: #ff2d55; }

    .marquee {
      background: #ff2d55;
      color: #fff;
      font-weight: 800;
      letter-spacing: 3px;
      font-size: 13px;
      padding: 8px 0;
      text-align: center;
      text-transform: uppercase;
    }

    .hero {
      background: linear-gradient(135deg, #ff2d55 0%, #ff8a00 50%, #ffde00 100%);
      color: #111;
      padding: 100px 50px 90px;
      text-align: center;
    }
    .hero p.eyebrow {
      font-weight: 800;
      letter-spacing: 4px;
      font-size: 13px;
      margin-bottom: 14px;
      text-transform: uppercase;
    }
    .hero h1 {
      font-size: 72px;
      font-weight: 900;
      line-height: 1.05;
      max-width: 800px;
      margin: 0 auto 24px;
      text-transform: uppercase;
    }
    .hero p.sub {
      font-size: 18px;
      font-weight: 600;
      max-width: 460px;
      margin: 0 auto 36px;
    }
    .btn {
      background: #111;
      color: #fff;
      padding: 16px 44px;
      text-transform: uppercase;
      letter-spacing: 2px;
      font-size: 14px;
      font-weight: 800;
      border: none;
      border-radius: 999px;
      cursor: pointer;
    }
    .btn:hover { background: #ff2d55; }

    .categories {
      display: flex;
      gap: 4px;
      padding: 4px;
      background: #111;
    }
    .cat {
      flex: 1;
      height: 220px;
      display: flex;
      align-items: flex-end;
      padding: 20px;
      color: #fff;
      font-weight: 900;
      font-size: 22px;
      text-transform: uppercase;
    }
    .cat1 { background: linear-gradient(160deg, #ff2d55, #b3003b); }
    .cat2 { background: linear-gradient(160deg, #7b2ff7, #2d0d6b); }
    .cat3 { background: linear-gradient(160deg, #00d2ff, #0066ff); }
    .cat4 { background: linear-gradient(160deg, #ffde00, #ff8a00); color: #111; }

    .collection {
      padding: 80px 50px;
    }
    .collection h2 {
      text-align: center;
      font-weight: 900;
      font-size: 36px;
      margin-bottom: 46px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .card {
      border: none;
      text-align: left;
      cursor: pointer;
    }
    .swatch {
      width: 100%;
      height: 280px;
      margin-bottom: 14px;
      border-radius: 10px;
      position: relative;
      overflow: hidden;
    }
    .tag {
      position: absolute;
      top: 12px;
      left: 12px;
      background: #ff2d55;
      color: #fff;
      font-size: 11px;
      font-weight: 800;
      padding: 5px 10px;
      border-radius: 999px;
      letter-spacing: 1px;
    }
    .s1 { background: linear-gradient(160deg, #ff8a00, #ff2d55); }
    .s2 { background: linear-gradient(160deg, #7b2ff7, #00d2ff); }
    .s3 { background: linear-gradient(160deg, #00c853, #00838f); }
    .s4 { background: linear-gradient(160deg, #ffde00, #ff2d55); }
    .s5 { background: linear-gradient(160deg, #ff2d55, #7b2ff7); }
    .s6 { background: linear-gradient(160deg, #0066ff, #00d2ff); }
    .s7 { background: linear-gradient(160deg, #ff8a00, #ffde00); }
    .s8 { background: linear-gradient(160deg, #b3003b, #ff2d55); }
    .card h3 {
      font-weight: 800;
      font-size: 16px;
      margin-bottom: 4px;
    }
    .card p.price {
      font-weight: 900;
      font-size: 16px;
      color: #ff2d55;
    }
    .card p.old {
      text-decoration: line-through;
      color: #999;
      font-size: 13px;
      display: inline;
      margin-left: 8px;
    }

    .banner {
      background: #111;
      color: #fff;
      text-align: center;
      padding: 70px 20px;
    }
    .banner h2 {
      font-size: 40px;
      font-weight: 900;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .banner p {
      color: #ccc;
      margin-bottom: 30px;
    }

    footer {
      text-align: center;
      padding: 36px;
      font-size: 13px;
      color: #999;
      background: #f5f5f5;
    }
    .badge {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #ff2d55;
      color: #fff;
      font-size: 11px;
      font-weight: 800;
      padding: 10px 16px;
      border-radius: 20px;
      letter-spacing: 1px;
      box-shadow: 0 4px 14px rgba(255,45,85,0.4);
    }
  </style>
</head>
<body>
  <div class="marquee">🔥 NEW DROP LIVE NOW — UP TO 60% OFF SELECT STYLES — FREE SHIPPING OVER $50 🔥</div>

  <header>
    <div class="logo">ISHAAN<span>VERSE</span></div>
    <nav>
      <a href="#">New In</a>
      <a href="#">Women</a>
      <a href="#">Men</a>
      <a href="#">Sale</a>
      <a href="/tasks">API</a>
    </nav>
  </header>

  <section class="hero">
    <p class="eyebrow">Summer Drop 001</p>
    <h1>Wear Loud. Live Louder.</h1>
    <p class="sub">Fresh fits, unreal prices, dropped weekly. Fashion that doesn't whisper.</p>
    <button class="btn">Shop the Drop</button>
  </section>

  <div class="categories">
    <div class="cat cat1">Women</div>
    <div class="cat cat2">Men</div>
    <div class="cat cat3">Streetwear</div>
    <div class="cat cat4">Accessories</div>
  </div>

  <section class="collection">
    <h2>Trending Now</h2>
    <div class="grid">
      <div class="card">
        <div class="swatch s1"><span class="tag">-40%</span></div>
        <h3>Oversized Bomber Jacket</h3>
        <p class="price">$39.99 <span class="old">$66.00</span></p>
      </div>
      <div class="card">
        <div class="swatch s2"><span class="tag">NEW</span></div>
        <h3>Neon Windbreaker</h3>
        <p class="price">$54.99</p>
      </div>
      <div class="card">
        <div class="swatch s3"><span class="tag">-25%</span></div>
        <h3>Utility Cargo Pants</h3>
        <p class="price">$44.99 <span class="old">$60.00</span></p>
      </div>
      <div class="card">
        <div class="swatch s4"><span class="tag">HOT</span></div>
        <h3>Graphic Statement Tee</h3>
        <p class="price">$19.99</p>
      </div>
      <div class="card">
        <div class="swatch s5"><span class="tag">NEW</span></div>
        <h3>Color Block Hoodie</h3>
        <p class="price">$49.99</p>
      </div>
      <div class="card">
        <div class="swatch s6"><span class="tag">-30%</span></div>
        <h3>Wide Leg Denim</h3>
        <p class="price">$41.99 <span class="old">$60.00</span></p>
      </div>
      <div class="card">
        <div class="swatch s7"><span class="tag">HOT</span></div>
        <h3>Chunky Platform Sneakers</h3>
        <p class="price">$79.99</p>
      </div>
      <div class="card">
        <div class="swatch s8"><span class="tag">-50%</span></div>
        <h3>Statement Puffer Vest</h3>
        <p class="price">$34.99 <span class="old">$70.00</span></p>
      </div>
    </div>
  </section>

  <section class="banner">
    <h2>Join the Verse</h2>
    <p>Sign up for early access to drops, exclusive discounts, and behind-the-scenes looks.</p>
    <button class="btn">Get 15% Off</button>
  </section>

  <footer>
    &copy; 2026 ISHAAN VERSE. Deployed via Jenkins &amp; Docker on AWS.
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