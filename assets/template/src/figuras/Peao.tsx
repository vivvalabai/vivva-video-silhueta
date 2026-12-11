// Peão: a figura humana do estilo. Cabeça redonda, pescoço fino e corpo em sino até o chão.
// Sem rosto, mãos ou pés. Braços são formas separadas que giram no ombro.
// Apoio no meio da base: use dentro de <No x y>.
//
// Ângulos dos braços em graus: 0 = pendurado ao lado do corpo, 90 = esticado para a frente
// (para o lado que a figura olha), 150 = erguido. Use `olha` = 1 (direita) ou -1 (esquerda).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COR } from "../tema";
import { prog } from "../tempo";

export type Pose = { frente: number; tras: number; inclina?: number };
export const POSES: Record<string, Pose> = {
  parado: { frente: 8, tras: 6 },
  aponta: { frente: 95, tras: 6 },
  ergue: { frente: 150, tras: 150 },
  ora: { frente: 55, tras: 55, inclina: 4 },
  oferece: { frente: 70, tras: 60 },
  semeia: { frente: 70, tras: 10 },
  cabisbaixo: { frente: 4, tras: 4, inclina: 8 },
};

/** Mistura de poses ao longo do tempo: [[segundo, "pose" | Pose], ...]. */
export const poseNoTempo = (t: number, chaves: [number, keyof typeof POSES | Pose][]): Pose => {
  const P = (p: keyof typeof POSES | Pose) => (typeof p === "string" ? POSES[p] : p);
  if (!chaves.length) return POSES.parado;
  let atual = P(chaves[0][1]);
  for (let i = 1; i < chaves.length; i++) {
    const k = prog(t, chaves[i][0] - 0.35, chaves[i][0] + 0.15);
    const b = P(chaves[i][1]);
    atual = { frente: atual.frente + (b.frente - atual.frente) * k, tras: atual.tras + (b.tras - atual.tras) * k, inclina: (atual.inclina ?? 0) + ((b.inclina ?? 0) - (atual.inclina ?? 0)) * k };
  }
  return atual;
};

export const Peao: React.FC<{
  altura?: number;
  cor?: string;
  olha?: 1 | -1;
  pose?: Pose;
  /** borda de luz dourada no lado do sol (1 = direita, -1 = esquerda) */
  luz?: 0 | 1 | -1;
  halo?: number;
  coracao?: number;
  fantasma?: boolean;
  /** objeto na mão da frente: "cajado" | "saco" */
  segura?: "cajado" | "saco";
  respira?: boolean;
  semente?: number;
}> = ({ altura = 300, cor = COR.silhueta, olha = 1, pose = POSES.parado, luz = 0, halo = 0, coracao = 0, fantasma = false, segura, respira = true, semente = 0 }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const h = altura;
  const r = h * 0.125; // cabeça
  const cabY = r + 2;
  const ombroY = h * 0.3;
  const baseW = h * 0.27;
  const resp = respira ? Math.sin(t * 1.6 + semente) * 0.008 : 0;
  const corFinal = fantasma ? COR.fantasma : cor;
  const braco = (ang: number, lado: number) => {
    // lado = 1 braço da frente, -1 de trás
    const bx = lado * h * 0.085;
    const L = h * 0.36, Wb = h * 0.062;
    return (
      <g transform={`translate(${bx},${ombroY + h * 0.02}) rotate(${-ang})`}>
        <rect x={-Wb / 2} y={0} width={Wb} height={L} rx={Wb / 2} fill={corFinal} />
        {segura === "cajado" && lado === 1 && <line x1={0} y1={L * 0.95 + h * 0.3} x2={0} y2={L * 0.95 - h * 0.6} transform={`rotate(${ang} 0 ${L * 0.95})`} stroke="#6A5332" strokeWidth={h * 0.018} strokeLinecap="round" />}
        {segura === "saco" && lado === 1 && <ellipse cx={0} cy={L * 1.02} rx={h * 0.07} ry={h * 0.055} fill="#B18E5A" />}
      </g>
    );
  };
  return (
    <svg width={h * 0.9} height={h * 1.02} viewBox={`${-h * 0.45} ${-h * 0.02} ${h * 0.9} ${h * 1.02}`}
      style={{ overflow: "visible", display: "block", filter: fantasma ? "blur(3px)" : undefined, opacity: fantasma ? 0.72 : 1 }}>
      {halo > 0 && (
        <g opacity={halo}>
          <circle cx={0} cy={cabY} r={r * 2.2} fill={COR.ouroLuz} opacity={0.25} />
          <circle cx={0} cy={cabY} r={r * 1.45} fill="none" stroke={COR.ouroClaro} strokeWidth={h * 0.012} />
        </g>
      )}
      <g transform={`scale(${olha},1) translate(0,${h}) rotate(${pose.inclina ?? 0}) scale(1,${1 + resp}) translate(0,${-h})`}>
        {braco(pose.tras, -1)}
        <path d={`M${-h * 0.07},${ombroY - h * 0.05} C${-h * 0.13},${ombroY + h * 0.05} ${-h * 0.17},${h * 0.62} ${-baseW},${h} L${baseW},${h} C${h * 0.17},${h * 0.62} ${h * 0.13},${ombroY + h * 0.05} ${h * 0.07},${ombroY - h * 0.05} Q0,${ombroY - h * 0.09} ${-h * 0.07},${ombroY - h * 0.05} Z`} fill={corFinal} />
        <rect x={-h * 0.03} y={cabY + r * 0.6} width={h * 0.06} height={ombroY - cabY - r * 0.4} fill={corFinal} />
        <circle cx={0} cy={cabY} r={r} fill={corFinal} />
        {luz !== 0 && (
          <g opacity={0.9}>
            <path d={`M${luz * h * 0.1},${ombroY} C${luz * h * 0.15},${ombroY + h * 0.1} ${luz * h * 0.19},${h * 0.62} ${luz * (baseW - 2)},${h - 2}`} stroke={COR.ouroClaro} strokeWidth={h * 0.012} fill="none" strokeLinecap="round" />
            <path d={`M${luz * r * 0.55},${cabY - r * 0.82} A${r},${r} 0 0 ${luz > 0 ? 1 : 0} ${luz * r * 0.92},${cabY + r * 0.38}`} stroke={COR.ouroClaro} strokeWidth={h * 0.011} fill="none" strokeLinecap="round" />
          </g>
        )}
        {coracao > 0 && (
          <g transform={`translate(0,${h * 0.47}) scale(${h * 0.0014 * (0.9 + coracao * 0.1)})`} opacity={coracao}>
            <circle r={60} fill={COR.ouroLuz} opacity={0.35} />
            <path d="M0,22 C-34,0 -36,-22 -18,-30 C-8,-34 0,-26 0,-18 C0,-26 8,-34 18,-30 C36,-22 34,0 0,22 Z" fill={COR.ouroLuz} />
          </g>
        )}
        {braco(pose.frente, 1)}
      </g>
    </svg>
  );
};
