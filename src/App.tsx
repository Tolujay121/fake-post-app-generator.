import { useState } from 'react';
import html2canvas from 'html2canvas';
import './App.css';

function App() {
  const [postText, setPostText] = useState("Naija to the world! 🇳🇬🔥");
  const [username, setUsername] = useState("@soft");
  const [likes, setLikes] = useState(12400);
  const [reposts, setReposts] = useState(2340);
  const [replies, setReplies] = useState(456);
  const [time, setTime] = useState("3h");
  const [platform, setPlatform] = useState<"twitter" | "instagram" | "linkedin">("twitter");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isDark, setIsDark] = useState(false);

  const emojis = ["😂", "🔥", "🇳🇬", "❤️", "🙌", "💰", "🚀", "😭", "🎉", "💯"];
  const templates = [
    { name: "Naija Wahala", text: "This country ehn... one day you’re rich, next day NEPA takes everything 😭🇳🇬" },
    { name: "Afrobeats Vibes", text: "New Wizkid drop loading... who else dey feel this energy? 🔥🇳🇬" },
    { name: "Lagos Traffic", text: "Left house at 6am, still stuck in traffic at 10am. Lagos na scam 😂🚗" },
    { name: "Crypto King", text: "Bought BTC at 2021 price, now I’m a Naija millionaire 🤑💰" },
    { name: "Relationship Drama", text: "She said she loves me but blocked me after I asked for her account number 😭" },
    { name: "Grind Mode", text: "From Abeokuta to Lagos... small boy doing big things 💪 #NaijaToTheWorld" },
  ];

  const addEmoji = (emoji: string) => setPostText(prev => prev + emoji);
  const loadTemplate = (text: string) => setPostText(text);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setAvatarUrl(URL.createObjectURL(e.target.files[0]));
  };

  const handleDownload = () => {
    const preview = document.getElementById("post-preview");
    if (preview) {
      html2canvas(preview, { scale: 3 }).then(canvas => {
        const link = document.createElement("a");
        link.download = `fake-${platform}-post.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      });
    }
  };

  return (
    <div className={`app ${isDark ? "dark" : ""}`}>
      <div className="header-bar">
        <h1>Fake Social Media Post Generator</h1>
        <button className="dark-toggle" onClick={() => setIsDark(!isDark)}>
          {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <section className="inputs">
        <label>Username: <input type="text" value={username} onChange={e => setUsername(e.target.value)} /></label>
        <label>Post Text: <textarea value={postText} onChange={e => setPostText(e.target.value)} /></label>

        {/* Emoji Picker */}
        <div className="emoji-picker">
          <p>Quick Emojis:</p>
          {emojis.map(emo => (
            <button key={emo} onClick={() => addEmoji(emo)} className="emoji-btn">{emo}</button>
          ))}
        </div>

        {/* Naija Templates */}
        <div className="templates">
          <p>Naija Templates (click one):</p>
          {templates.map((t, i) => (
            <button key={i} onClick={() => loadTemplate(t.text)} className="template-btn">
              {t.name}
            </button>
          ))}
        </div>

        <label>Likes: <input type="number" value={likes} onChange={e => setLikes(Number(e.target.value))} /></label>
        <label>Reposts: <input type="number" value={reposts} onChange={e => setReposts(Number(e.target.value))} /></label>
        <label>Replies: <input type="number" value={replies} onChange={e => setReplies(Number(e.target.value))} /></label>
        <label>Time ago: <input type="text" value={time} onChange={e => setTime(e.target.value)} /></label>

        <label>Platform:
          <select value={platform} onChange={e => setPlatform(e.target.value as any)}>
            <option value="twitter">Twitter / X</option>
            <option value="instagram">Instagram</option>
            <option value="linkedin">LinkedIn</option>
          </select>
        </label>

        <label>Avatar: <input type="file" accept="image/*" onChange={handleAvatarChange} /></label>
      </section>

      <section className="preview">
        <h2>Live Preview ({platform === "twitter" ? "Twitter/X" : platform === "instagram" ? "Instagram" : "LinkedIn"} Style)</h2>
        <div id="post-preview" className={`post ${platform} ${isDark ? "dark-preview" : ""}`}>
          <div className="header">
            {avatarUrl && <img src={avatarUrl} alt="Avatar" className="avatar" />}
            <div>
              <span className="username">{username}</span>
              <span className="verified">✔</span>
            </div>
          </div>
          <p className="content">{postText}</p>
          <div className="footer">
            <span>{time}</span>
            <div className="stats">
              <span>💬 {replies}</span>
              <span>🔄 {reposts}</span>
              <span>❤️ {likes}</span>
            </div>
          </div>
        </div>
      </section>

      <button onClick={handleDownload} className="download-btn">Download as Image 📸</button>
      <footer className="footer-credit">
  Made with ❤️ by <a href="www.linkedin.com/in/toluwani-bamidelejeje-a427a128b" target="_blank" rel="noopener noreferrer">Toluwani (@soft)</a> • {new Date().getFullYear()}
</footer>
    </div>
  );
}



export default App;