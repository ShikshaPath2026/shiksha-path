import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

const boards = ['UP Board', 'CBSE'] as const
const grades = Array.from({ length: 10 }, (_, i) => String(i + 1))

const primary = ['हिंदी', 'English', 'गणित', 'पर्यावरण अध्ययन']
const middle = ['हिंदी', 'English', 'गणित', 'विज्ञान', 'सामाजिक विज्ञान', 'संस्कृत']
const secondary = ['हिंदी', 'English', 'गणित', 'विज्ञान', 'सामाजिक विज्ञान', 'संस्कृत / वैकल्पिक विषय']

function subjectsFor(grade: string): string[] {
  const g = Number(grade)
  if (g <= 5) return primary
  if (g <= 8) return middle
  return secondary
}

const resources = [
  { icon: '📘', title: 'अध्यायवार नोट्स', text: 'आसान भाषा में पढ़ें और मुख्य बातें दोहराएँ।', status: 'जल्द आ रहा है' },
  { icon: '🧠', title: 'प्रैक्टिस क्विज़', text: 'छोटे MCQ टेस्ट से अपनी तैयारी जाँचें।', status: 'डेमो उपलब्ध' },
  { icon: '📄', title: 'वर्कशीट और PDF', text: 'अभ्यास के लिए वर्कशीट और अध्ययन सामग्री।', status: 'जल्द आ रहा है' },
]

const mainSubjects = [
  'गणित / Mathematics',
  'विज्ञान / Science',
  'हिंदी / Hindi',
  'English',
  'सामाजिक विज्ञान / Social Science',
  'संस्कृत / Sanskrit',
  'कंप्यूटर / Computer',
]

const quizOptions = [
  { label: 'A. श्वसन', correct: false },
  { label: 'B. प्रकाश संश्लेषण', correct: true },
  { label: 'C. वाष्पोत्सर्जन', correct: false },
  { label: 'D. अंकुरण', correct: false },
]

function Home() {
  const [board, setBoard] = useState<string>(boards[0])
  const [grade, setGrade] = useState('1')
  const [picked, setPicked] = useState<number | null>(null)

  const pickedCorrect = picked !== null && quizOptions[picked].correct

  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            Shiksha<span>Path</span> ✦
          </div>
          <nav aria-label="मुख्य नेविगेशन">
            <a href="#classes">कक्षाएँ</a>
            <a href="#subjects">विषय</a>
            <a href="#quiz">क्विज़</a>
            <a href="/up-board-class-10">कक्षा 10 सामग्री</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">UP Board + CBSE · कक्षा 1–10 · 100% Free</span>
            <h1>
              सीखो, समझो
              <br />
              और आगे बढ़ो!
            </h1>
            <p>
    l          हर बच्चे के लिए आसान पढ़ाई। अपनी कक्षा और बोर्ड चुनें, विषयों के साथ अभ्यास करें और रोज़ कुछ नया
              सीखें।
            </p>
            <a className="btn btn-light" href="#classes">
              पढ़ाई शुरू करें →
            </a>
          </div>
          <div className="hero-card">
            <div className="big">1–10</div>
            <strong>कक्षा 1 से 10 तक</strong>
            <p>एक ही जगह पर सीखने के संसाधन।</p>
            <div className="pill">हिंदी + English</div>
          </div>
        </div>
      </section>

      <main>
        <section id="classes">
          <div className="section-head">
            <div>
              <h2>अपनी कक्षा चुनें</h2>
              <p className="sub">बोर्ड और कक्षा चुनकर उपलब्ध विषय देखें।</p>
            </div>
          </div>
          <div className="panel">
            <div className="controls">
              <div>
                <label htmlFor="board">अपना बोर्ड चुनें</label>
                <select id="board" value={board} onChange={(e) => setBoard(e.target.value)}>
                  {boards.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="grade">अपनी कक्षा चुनें</label>
                <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
                  {grades.map((g) => (
                    <option key={g} value={g}>
                      कक्षा {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="subjects" aria-live="polite" aria-label={`${board} · कक्षा ${grade} के विषय`}>
              {subjectsFor(grade).map((s) => (
                <span key={s} className="subject">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="grid">
            {resources.map((r) => (
              <article key={r.title} className="card">
                <div className="icon" aria-hidden="true">
                  {r.icon}
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span className="pill">{r.status}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="subjects" style={{ marginTop: 38 }}>
          <div className="section-head">
            <div>
              <h2>मुख्य विषय</h2>
              <p className="sub">कक्षा के अनुसार विषयों की सूची बदल सकती है।</p>
            </div>
          </div>
          <div className="panel">
            <div className="subjects">
              {mainSubjects.map((s) => (
                <span key={s} className="subject">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="quiz" style={{ marginTop: 38 }}>
          <div className="section-head">
            <div>
              <h2>आज का छोटा क्विज़</h2>
              <p className="sub">एक नमूना प्रश्न हल करके देखें।</p>
            </div>
          </div>
          <div className="panel">
            <div className="pill">कक्षा 6 · विज्ञान · डेमो प्रश्न</div>
            <div className="quiz-q">पौधे अपना भोजन मुख्य रूप से किस प्रक्रिया से बनाते हैं?</div>
            {quizOptions.map((o, i) => (
              <button
                key={o.label}
                type="button"
                className="option"
                aria-pressed={picked === i}
                style={picked === i ? { borderColor: o.correct ? '#0f9d78' : '#dc4545' } : undefined}
                onClick={() => setPicked(i)}
              >
                {o.label}
              </button>
            ))}
            <div
              className="feedback"
              aria-live="polite"
              style={{ color: pickedCorrect ? '#0f9d78' : '#dc4545' }}
            >
              {picked === null ? '' : pickedCorrect ? 'सही जवाब! शाबाश 🎉' : 'अभी सही नहीं। फिर कोशिश करें।'}
            </div>
            <button type="button" className="btn btn-blue" onClick={() => setPicked(null)}>
              फिर से प्रयास करें
            </button>
          </div>
        </section>

        <p className="notice">
          ध्यान दें: यह Shiksha Path का शुरुआती डेमो है। अभी इसमें नमूना क्विज़ और विषय सूची है; सभी कक्षाओं का पूरा
          पाठ्यक्रम, सत्यापित नोट्स, PDF और अध्यायवार टेस्ट जोड़ना अगला चरण होगा। बोर्ड/स्कूल की नवीनतम पाठ्यपुस्तक
          और सिलेबस से सामग्री मिलाकर ही प्रकाशित करें।
        </p>
      </main>

      <footer>
        <div className="brand" style={{ color: 'white' }}>
          Shiksha<span>Path</span> ✦
        </div>
        <p>सीखो, समझो और आगे बढ़ो!</p>
        <p>UP Board + CBSE | कक्षा 1–10 | मुफ्त शिक्षा</p>
      </footer>
    </>
  )
}
