
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/up-board-class-10')({
  component: UpBoardClass10,
})

function UpBoardClass10() {
  return (
    <main style={{ maxWidth: 900, margin: 'auto', padding: 20 }}>
      <h1>UP Board Class 10 Study Material</h1>
      <p>कक्षा 10 के विद्यार्थियों के लिए हिंदी और अंग्रेजी में अध्ययन सामग्री।</p>

      <h2>विषय (Subjects)</h2>
      <ul>
        <li>हिंदी (Hindi)</li>
        <li>अंग्रेजी (English)</li>
        <li>गणित (Mathematics)</li>
        <li>विज्ञान (Science)</li>
        <li>सामाजिक विज्ञान (Social Science)</li>
        <li>संस्कृत (Sanskrit)</li>
      </ul>
      
<h2>2026–27 का आधिकारिक सिलेबस (Syllabus)</h2>

<div style={{ display: 'grid', gap: 12 }}>
  <a href="/901-Hindi-Class-10.pdf" download>हिंदी – सिलेबस PDF डाउनलोड करें</a>
  <a href="/917-English-Class-10.pdf" download>अंग्रेजी – सिलेबस PDF डाउनलोड करें</a>
  <a href="/923-Sanskrit-Class-10.pdf" download>संस्कृत – सिलेबस PDF डाउनलोड करें</a>
  <a href="/928-Maths-Class-10.pdf" download>गणित – सिलेबस PDF डाउनलोड करें</a>
  <a href="/931-Science-Class-10.pdf" download>विज्ञान – सिलेबस PDF डाउनलोड करें</a>
  <a href="/932-Social-Science-Class-10.pdf" download>सामाजिक विज्ञान – सिलेबस PDF डाउनलोड करें</a>
</div>

<hr />


      <hr />

      <h2>गणित – अध्याय 1: वास्तविक संख्याएँ</h2>
      <h3>महत्वपूर्ण नोट्स</h3>
      <ol>
        <li>प्राकृतिक संख्याएँ: 1, 2, 3, 4, ...</li>
        <li>पूर्ण संख्याएँ: 0, 1, 2, 3, ...</li>
        <li>पूर्णांक: ..., -2, -1, 0, 1, 2, ...</li>
        <li>परिमेय संख्या को p/q के रूप में लिख सकते हैं, जहाँ q शून्य नहीं है।</li>
      </ol>

      <h3>यूक्लिड विभाजन प्रमेय</h3>
      <p>
        किसी धनात्मक पूर्णांक a और b के लिए:
        a = bq + r, जहाँ 0 ≤ r &lt; b।
      </p>

      <h3>महत्वपूर्ण प्रश्न और उत्तर</h3>
      <p><b>प्रश्न 1:</b> परिमेय संख्या किसे कहते हैं?</p>
      <p>
        <b>उत्तर:</b> वह संख्या जिसे p/q के रूप में लिखा जा सके,
        जहाँ p और q पूर्णांक हों तथा q ≠ 0 हो।
      </p>

      <h3>अभ्यास प्रश्न (MCQ)</h3>
      <p>1. निम्न में से कौन-सी परिमेय संख्या है?</p>
      <ol type="A">
        <li>√2</li>
        <li>π</li>
        <li>3/4</li>
        <li>√5</li>
      </ol>
      <p><b>सही उत्तर:</b> 3/4</p>
      
<h2>अध्याय 1: वास्तविक संख्याएँ (Real Numbers)</h2>

<h3>1. यूक्लिड विभाजन प्रमेय (Euclid's Division Lemma)</h3>
<p>
किसी भी दो धनात्मक पूर्णांकों a और b के लिए:
</p>
<p><b>a = bq + r</b>, जहाँ 0 ≤ r &lt; b</p>

<h3>2. अंकगणित का आधारभूत प्रमेय (Fundamental Theorem of Arithmetic)</h3>
<p>
प्रत्येक संयुक्त संख्या को अभाज्य संख्याओं के गुणनफल के रूप में अद्वितीय तरीके से लिखा जा सकता है।
</p>
<p>
Every composite number can be expressed as a unique product of prime numbers.
</p>

<h3>3. हल किए हुए उदाहरण (Solved Examples)</h3>

<p><b>प्रश्न 1:</b> 24 और 36 का HCF ज्ञात कीजिए।</p>
<p>हल: 24 = 2 × 2 × 2 × 3</p>
<p>36 = 2 × 2 × 3 × 3</p>
<p><b>उत्तर: HCF = 12</b></p>

<p><b>प्रश्न 2:</b> 12 और 18 का LCM ज्ञात कीजिए।</p>
<p>12 = 2 × 2 × 3</p>
<p>18 = 2 × 3 × 3</p>
<p><b>उत्तर: LCM = 36</b></p>

<h3>4. महत्वपूर्ण प्रश्न (Important Questions)</h3>
<ol>
<li>अभाज्य संख्या किसे कहते हैं?</li>
<li>परिमेय संख्या की परिभाषा लिखिए।</li>
<li>HCF और LCM में अंतर बताइए।</li>
<li>यूक्लिड विभाजन प्रमेय लिखिए।</li>
<li>अंकगणित का आधारभूत प्रमेय समझाइए।</li>
</ol>

<h3>5. अभ्यास प्रश्न (Practice)</h3>
<p>निम्नलिखित संख्याओं का HCF ज्ञात कीजिए:</p>
<ol>
<li>18 और 24</li>
<li>36 और 48</li>
<li>56 और 72</li>
</ol>

    </main>
  )
}
