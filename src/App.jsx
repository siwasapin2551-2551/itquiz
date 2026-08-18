import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "12345678") {
      setLogin(true);
      setError("");
    } else {
      setError("Username หรือ Password ไม่ถูกต้อง");
    }
  };

  if (!login) {
    return (
      <div className="login-page">
        <div className="login-box">
          <div className="bat-logo">🦇</div>

          <p className="welcome">WELCOME TO GOTHAM</p>

          <h1>BATMAN</h1>

          <p className="subtitle">CHARACTER DATABASE</p>

          <form onSubmit={handleLogin}>
            <label>USERNAME</label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <label>PASSWORD</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">
              ACCESS DATABASE
            </button>
          </form>

          <p className="classified">
            CLASSIFIED • GOTHAM CITY
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="batman-page">
      <header>
        <div className="logo">🦇 BATMAN</div>

        <nav>
          <a href="#home">HOME</a>
          <a href="#history">HISTORY</a>
          <a href="#abilities">ABILITIES</a>
          <a href="#gallery">GALLERY</a>
        </nav>

        <button onClick={() => setLogin(false)}>
          LOGOUT
        </button>
      </header>

      <section id="home" className="hero">
        <div>
          <p>THE DARK KNIGHT</p>

          <h2>BATMAN</h2>

          <h3>THE LEGEND OF GOTHAM</h3>

          <p className="hero-text">
            นักรบแห่งรัตติกาล ผู้ปกป้องเมือง Gotham
            <br />
            และต่อสู้กับอาชญากรรมโดยไม่มีพลังเหนือมนุษย์
          </p>

          <a href="#history">EXPLORE STORY ↓</a>
        </div>

        <div className="hero-symbol">🦇</div>
      </section>

      <section id="history" className="section">
        <p className="number">01 — HISTORY</p>

        <h2>ประวัติของ BATMAN</h2>

        <div className="history">
          <div className="image-box">
            <img src="/images/batman.jpg" alt="Batman" />
          </div>

          <div className="story">
            <h3>BRUCE WAYNE</h3>

            <p>
              Batman คือ Bruce Wayne มหาเศรษฐีแห่งเมือง Gotham
              ผู้เลือกใช้ชีวิตในยามค่ำคืนเพื่อปกป้องผู้คน
              และต่อสู้กับอาชญากรรม
            </p>

            <p>
              หลังจากสูญเสียพ่อและแม่ในวัยเด็ก
              Bruce ได้ฝึกฝนร่างกาย จิตใจ ศิลปะการต่อสู้
              และทักษะการสืบสวน
            </p>

            <p>
              เขาจึงสร้างตัวตนของ Batman ขึ้นมา
              โดยใช้สัญลักษณ์ค้างคาวเพื่อสร้างความหวาดกลัว
              ให้กับเหล่าอาชญากร
            </p>
          </div>
        </div>
      </section>

      <section className="facts">
        <div>
          <strong>1939</strong>
          <span>FIRST APPEARANCE</span>
        </div>

        <div>
          <strong>BRUCE WAYNE</strong>
          <span>REAL IDENTITY</span>
        </div>

        <div>
          <strong>GOTHAM</strong>
          <span>HOME CITY</span>
        </div>

        <div>
          <strong>THE BAT</strong>
          <span>SYMBOL</span>
        </div>
      </section>

      <section id="abilities" className="section dark">
        <p className="number">02 — ABILITIES</p>

        <h2>ความสามารถ</h2>

        <div className="cards">
          <div>
            <span>🥋</span>
            <h3>COMBAT</h3>
            <p>เชี่ยวชาญศิลปะการต่อสู้และการต่อสู้ระยะประชิด</p>
          </div>

          <div>
            <span>🔎</span>
            <h3>DETECTIVE</h3>
            <p>มีทักษะการสืบสวน วิเคราะห์หลักฐาน และแก้ปริศนา</p>
          </div>

          <div>
            <span>🧠</span>
            <h3>STRATEGY</h3>
            <p>นักวางแผนที่สามารถเตรียมรับมือสถานการณ์ต่าง ๆ</p>
          </div>

          <div>
            <span>🦇</span>
            <h3>TECHNOLOGY</h3>
            <p>ใช้อุปกรณ์และเทคโนโลยีขั้นสูงในการต่อสู้</p>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <p>THE LEGEND OF GOTHAM</p>

        <h2>
          ไม่มีพลังพิเศษ
          <br />
          แต่ไม่เคยยอมแพ้
        </h2>
      </section>

      <section id="gallery" className="section">
        <p className="number">03 — GALLERY</p>

        <h2>BATMAN GALLERY</h2>

        <div className="gallery">
          <img src="/images/batman.jpg" alt="Batman" />

          <div>
            <span>GOTHAM</span>
            <h3>THE DARK KNIGHT</h3>
          </div>

          <div>
            <span>SYMBOL</span>
            <h3>THE BAT</h3>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <h2>🦇 BATMAN</h2>
          <p>THE DARK KNIGHT</p>
        </div>

        <p>© 2026 Batman Character Profile</p>
      </footer>
    </div>
  );
}

export default App;