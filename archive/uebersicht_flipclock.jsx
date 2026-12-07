import { css } from "uebersicht";

export const command = "date '+%H%M'";
export const refreshFrequency = 1000;

// Position auf dem Bildschirm
export const className = `
  left: 60px;
  bottom: 60px;
`;

const row = css`
  display: flex;
  gap: 16px;
`;

const card = css`
  position: relative;
  width: 210px;
  height: 180px;
  border-radius: 16px;
  background: #161616;
  color: #d9d9d9;
  font: 700 140px "Helvetica Neue", sans-serif;
  letter-spacing: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    height: 3px;
    background: rgba(0, 0, 0, 0.7);
  }
`;

export const render = ({ output }) => {
  const t = (output || "").trim();
  if (t.length < 4) return null;
  return (
    <div className={row}>
      <div className={card}>{t.slice(0, 2)}</div>
      <div className={card}>{t.slice(2, 4)}</div>
    </div>
  );
};