import { useMemo, useState } from "react";
import { TextField, List, ListItem, ListItemText, Button, Divider } from "@mui/material";
import phoneCodes from "../assets/phoneCodes";

export default function PhoneCodes() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return phoneCodes;
    return phoneCodes.filter(
      (p) => p.country.toLowerCase().includes(s) || p.code.replace("+", "").includes(s.replace("+", ""))
    );
  }, [q]);

  const copy = async (text) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        alert(`Copied ${text} to clipboard`);
      } else {
        // fallback
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        alert(`Copied ${text} to clipboard`);
      }
    } catch {
      alert("Cannot copy to clipboard. Please copy manually.");
    }
  };

  return (
    <>
      <div className="max-w-xl flex flex-col gap-3">
        <h2 className="page-title">Phone Country Codes</h2>
        <TextField
          label="Search country or code"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <List sx={{ background: "#fff", borderRadius: 1 }}>
          {filtered.map((p, idx) => (
            <div key={p.code + p.country}>
              <ListItem
                secondaryAction={
                  <Button size="small" onClick={() => copy(p.code)}>
                    Copy {p.code}
                  </Button>
                }
              >
                <ListItemText primary={p.country} secondary={p.code} />
              </ListItem>
              {idx < filtered.length - 1 && <Divider component="li" />}
            </div>
          ))}
        </List>
      </div>
    </>
  );
}
