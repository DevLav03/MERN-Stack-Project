import { useEffect, useState } from "react";

const Settings = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    const savedLang = localStorage.getItem("language");

    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLanguage(savedLang);
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return (
    <div >
      <h2>App Settings</h2>

      {/* Theme */}
      <div style={{ marginBottom: 20 }}>
        <h4>Theme</h4>
        <button className="lightButton" onClick={() => setTheme("light")}>Light</button>
        <button className="darkButton" onClick={() => setTheme("dark")} style={{ marginLeft: 10 }}>
          Dark
        </button>
      </div>

      {/* Language */}
      <div style={{ marginBottom: 20 }}>
        <h4>Language</h4>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
        >
          <option value="en">English</option>
          <option value="ta">Tamil</option>
        </select>
      </div>

      {/* Info */}
      <div>
        <h4>System</h4>
        <p>App Version: v1.0.0</p>
      </div>
    </div>
  );
};

export default Settings;
