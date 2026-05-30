import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ShieldAlert, MailWarning, Globe, Lock, Brain } from "lucide-react";

export default function PhishingAwarenessWebsite() {
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});

  const quizQuestions = [
    {
      question: "Which is a common sign of phishing email?",
      options: ["Official domain", "Urgent password request", "HTTPS", "Verified sender"],
      answer: "Urgent password request",
    },
    {
      question: "What should you check before clicking a link?",
      options: ["Sender address", "Website URL", "HTTPS", "All of the above"],
      answer: "All of the above",
    },
    {
      question: "What does 2FA stand for?",
      options: ["Two File Access", "Two Firewall Applications", "Two-Factor Authentication", "Two Fake Accounts"],
      answer: "Two-Factor Authentication",
    },
    {
      question: "Which tactic creates fear in victims?",
      options: ["Fear tactic", "Greed tactic", "Curiosity tactic", "Authority tactic"],
      answer: "Fear tactic",
    },
    {
      question: "Which website is safer?",
      options: ["http://bank-login.xyz", "https://mybank.com", "http://freegift.ru", "https://paypal-security-login.xyz"],
      answer: "https://mybank.com",
    },
    {
      question: "Why do attackers use fake websites?",
      options: ["To improve internet speed", "To steal personal information", "To repair devices", "To create games"],
      answer: "To steal personal information",
    },
    {
      question: "What should you do if you receive suspicious attachment?",
      options: ["Open immediately", "Share with friends", "Delete or report it", "Reply with details"],
      answer: "Delete or report it",
    },
    {
      question: "Which is an example of social engineering?",
      options: ["Software update", "Pretending to be bank officer", "Installing antivirus", "Changing wallpaper"],
      answer: "Pretending to be bank officer",
    },
    {
      question: "Which password is strongest?",
      options: ["123456", "password", "V!jay@2026#Safe", "abcdef"],
      answer: "V!jay@2026#Safe",
    },
    {
      question: "What is the safest action when unsure about email authenticity?",
      options: ["Click link quickly", "Ignore security", "Verify with official source", "Share OTP"],
      answer: "Verify with official source",
    },
  ];

  const handleAnswer = (index, option) => {
    setAnswers({ ...answers, [index]: option });
  };

  const handleSubmit = () => {
    let newScore = 0;
    quizQuestions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        newScore++;
      }
    });
    setScore(newScore);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-gradient-to-r from-blue-900 to-cyan-700 text-white p-10 shadow-2xl">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-4 flex items-center gap-3">
            <ShieldAlert className="w-12 h-12" />
            Phishing Awareness Training Website
          </h1>
          <p className="text-xl leading-8 max-w-4xl">
            Learn how to recognize phishing emails, fake websites, and social engineering attacks with interactive demonstrations, cybersecurity tips, and quizzes.
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid gap-8">
        <Card className="rounded-3xl shadow-xl border-0">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              🎥 2-Minute Video Demonstration
            </h2>

            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-300">
              <iframe
                className="w-full h-[450px]"
                src="https://www.youtube.com/embed/3gpOM9qQqEU?autoplay=0&rel=0&controls=1"
                title="Phishing Awareness Video"
                allowFullScreen
              ></iframe>
            </div>

            <div className="mt-5 bg-blue-100 rounded-2xl p-5 shadow-md border border-blue-300 hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-2xl font-bold mb-3">🎙️ Voiceover Explanation</h3>
              <p className="text-lg leading-8">
                This video demonstrates how cybercriminals create phishing emails and fake websites to steal passwords, banking information, OTPs, and personal details. The voiceover explains how to identify suspicious sender addresses, fake login pages, and emotional manipulation techniques used by attackers.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-3xl shadow-xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                <MailWarning className="w-8 h-8 text-red-500" />
                Recognizing Phishing Emails
              </h2>

              <ul className="space-y-4 text-lg leading-8 list-disc pl-6">
                <li>Check suspicious sender addresses.</li>
                <li>Beware of urgent messages demanding immediate action.</li>
                <li>Hover over links before clicking.</li>
                <li>Avoid downloading unknown attachments.</li>
                <li>Watch for spelling and grammar mistakes.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                <Globe className="w-8 h-8 text-blue-600" />
                Identifying Fake Websites
              </h2>

              <ul className="space-y-4 text-lg leading-8 list-disc pl-6">
                <li>Verify HTTPS security.</li>
                <li>Check for spelling changes in URLs.</li>
                <li>Avoid websites with excessive popups.</li>
                <li>Look for professional design and branding.</li>
                <li>Never enter OTPs on suspicious websites.</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Brain className="w-9 h-9 text-purple-600" />
              Social Engineering Tactics
            </h2>

            <div className="grid md:grid-cols-2 gap-6 text-lg leading-8">
              <div className="bg-red-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">⚠ Fear Tactic</h3>
                <p>“Your account will be suspended immediately!”</p>
              </div>

              <div className="bg-yellow-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">🎁 Greed Tactic</h3>
                <p>“You won ₹10,000 reward! Claim now.”</p>
              </div>

              <div className="bg-cyan-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">👮 Authority Tactic</h3>
                <p>Attackers pretend to be bank officials or HR teams.</p>
              </div>

              <div className="bg-pink-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">🧠 Curiosity Tactic</h3>
                <p>“See who viewed your profile.”</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Lock className="w-9 h-9 text-green-600" />
              Best Practices & Safety Tips
            </h2>

            <div className="grid md:grid-cols-2 gap-5 text-lg">
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">🔐 ✔ Use strong passwords</div>
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">📲 ✔ Enable Two-Factor Authentication</div>
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">💻 ✔ Keep software updated</div>
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">🚫 ✔ Never share OTPs</div>
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">📧 ✔ Verify sender email address</div>
              <div className="bg-green-100 rounded-2xl p-5 hover:scale-105 transition-all duration-300 shadow-md">⚠️ ✔ Report suspicious emails immediately</div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6">🌍 Real-World Phishing Example</h2>

            <div className="bg-slate-200 rounded-2xl p-6 text-lg leading-8">
              <p>
                Attackers often send fake banking emails such as:
              </p>

              <div className="bg-white rounded-xl p-5 mt-4 border-l-4 border-red-500 shadow-md">
                “Your bank account has been locked. Click here to verify your account immediately.”
              </div>

              <p className="mt-5">
                Victims are redirected to fake websites where usernames, passwords, and OTPs are stolen.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6">🧠 Interactive Quiz</h2>

            <Progress value={(Object.keys(answers).length / quizQuestions.length) * 100} className="mb-6" />

            <div className="space-y-8">
              {quizQuestions.map((q, index) => (
                <div key={index} className="bg-slate-100 rounded-2xl p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-slate-200">
                  <h3 className="text-xl font-semibold mb-4">
                    {index + 1}. {q.question}
                  </h3>

                  <div className="grid gap-3">
                    {q.options.map((option, idx) => (
                      <Button
                        key={idx}
                        variant={answers[index] === option ? "default" : "outline"}
                        className="justify-start text-left h-auto py-3 whitespace-normal"
                        onClick={() => handleAnswer(index, option)}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button className="px-10 py-6 text-lg rounded-2xl" onClick={handleSubmit}>
                Submit Quiz
              </Button>
            </div>

            {submitted && (
              <div className="mt-8 bg-blue-100 rounded-2xl p-8 text-center shadow-md">
                <h3 className="text-3xl font-bold mb-3">
                  🎉 Your Score: {score} / {quizQuestions.length}
                </h3>

                <p className="text-lg leading-8">
                  {score >= 8
                    ? "🏆 Excellent! You are highly aware of phishing attacks and online scams."
                    : score >= 5
                    ? "👏 Good effort! Continue improving your cybersecurity awareness and safe browsing habits."
                    : "📚 You should review phishing awareness concepts again for better online protection."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-xl bg-gradient-to-r from-blue-900 to-cyan-700 text-white border-0">
          <CardContent className="p-10 text-center">
            <h2 className="text-4xl font-bold mb-5">🛡️ Stay Cyber Safe</h2>
            <p className="text-xl leading-8 max-w-4xl mx-auto">
              Think before you click, verify before you trust, and stay alert against phishing attacks and fake websites.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
