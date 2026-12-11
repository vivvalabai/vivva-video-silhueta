// EXEMPLO: "O semeador" (Mateus 13) no estilo silhueta.
// Um mundo só, sem corte seco: o semeador atravessa quatro chãos enquanto a câmera o acompanha;
// depois a cena se dissolve num diagrama, vira cartão de ênfase e um portal abre a cena final.
import React from "react";
import { AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COR } from "./tema";
import { em, faixa, prog } from "./tempo";
import { Camada, Chave, No, Palco } from "./palco/Palco";
import { Ceu, Veu } from "./palco/Clima";
import { Caminho, Chao, Colina, Espinhos, FaixaNevoa, Pedras, TerraArada } from "./mundo/Terreno";
import { Arvore, Planta, Trigo } from "./mundo/Vida";
import { Nuvem, Particulas, Passaros, RaioDeLuz, Sol } from "./mundo/Ar";
import { Casa } from "./mundo/Construcoes";
import { Peao, POSES } from "./figuras/Peao";
import { Titulo } from "./texto/Titulo";
import { Rotulo } from "./texto/Rotulo";
import { Lista } from "./texto/Lista";
import { Legenda } from "./texto/Legenda";
import { FundoLiso, IconeCirculo, Seta, TextoDiagrama } from "./diagramas/Diagrama";
import { Assinatura, CartaoEnfase, Portal } from "./transicoes/Transicoes";

export const DURACAO = 50;
const FIM_FALA = 45.9;

// ── Mundo: cinco regiões ao longo do eixo x ────────────────────────────────
const R = { semear: 0, caminho: 1100, pedras: 2200, espinhos: 3300, boa: 4400 };
const BASE = 1340; // onde os pés do semeador tocam o chão
const CHAO = 1290; // onde as sementes caem

const CAMERA: Chave[] = [
  { t: 0, x: 0, y: 1130, zoom: 2.3 },
  { t: 2.6, x: 150, y: 990, zoom: 1.04 },
  { t: 4.6, x: 260, y: 960, zoom: 1 },
  { t: 6.6, x: R.caminho + 40, y: 960, zoom: 1.02 },
  { t: 9.6, x: R.caminho + 90, y: 990, zoom: 1.1 },
  { t: 11.6, x: R.pedras + 40, y: 960, zoom: 1 },
  { t: 16.0, x: R.pedras + 110, y: 1000, zoom: 1.13 },
  { t: 17.9, x: R.espinhos + 40, y: 960, zoom: 1 },
  { t: 21.9, x: R.espinhos + 110, y: 1000, zoom: 1.12 },
  { t: 23.7, x: R.boa + 40, y: 960, zoom: 1 },
  { t: 28.2, x: R.boa + 80, y: 940, zoom: 1.08 },
];

// semeador: [segundo, x] — anda entre as regiões
const PASSOS: [number, number][] = [
  [0, R.semear], [4.6, R.semear], [6.3, R.caminho - 280], [9.7, R.caminho - 280], [11.4, R.pedras - 280],
  [16.0, R.pedras - 280], [17.6, R.espinhos - 280], [21.9, R.espinhos - 280], [23.4, R.boa - 280],
];
const LANCES = [2.7, 4.75, 6.35, 10.1, 17.2, 22.95];

const semeadorX = (t: number) => {
  for (let i = 0; i < PASSOS.length - 1; i++) {
    const [ta, xa] = PASSOS[i], [tb, xb] = PASSOS[i + 1];
    if (t <= tb) return xa + (xb - xa) * prog(t, ta, tb);
  }
  return PASSOS[PASSOS.length - 1][1];
};
const andando = (t: number) => PASSOS.some(([ta, xa], i) => i < PASSOS.length - 1 && PASSOS[i + 1][1] !== xa && t > ta && t < PASSOS[i + 1][0]);
const lance = (t: number) => Math.max(0, ...LANCES.map((l) => (t > l - 0.25 && t < l + 0.45 ? Math.sin(((t - l + 0.25) / 0.7) * Math.PI) : 0)));

/** Sementes que já caíram no chão de uma região (somem quando `somem` chega). */
const SementesNoChao: React.FC<{ x: number; t: number; aparecem: number; somem?: number; n?: number }> = ({ x, t, aparecem, somem, n = 9 }) => {
  const o = prog(t, aparecem, aparecem + 0.3) * (somem ? 1 - prog(t, somem, somem + 0.6) : 1);
  if (o <= 0) return null;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
      {Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={x + 40 + random("s" + x + i) * 420} cy={CHAO - 6 + random("sy" + x + i) * 22} rx={3.6} ry={2.6} fill={COR.ouroClaro} />)}
    </svg>
  );
};

/** Aves que descem, bicam o chão e vão embora. */
const Aves: React.FC<{ x: number; t: number; chegam: number; vao: number }> = ({ x, t, chegam, vao }) => {
  if (t < chegam - 1 || t > vao + 1.5) return null;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[0, 1, 2, 3].map((i) => {
        const alvoX = x + 120 + i * 95, alvoY = CHAO - 4;
        const desce = prog(t, chegam - 0.9 + i * 0.12, chegam + i * 0.12);
        const sobe = prog(t, vao + i * 0.1, vao + 1.2 + i * 0.1);
        const px = alvoX + (1 - desce) * 520 + sobe * 600, py = alvoY - (1 - desce) * 620 - sobe * 700;
        const noChao = desce >= 1 && sobe <= 0;
        const bica = noChao ? Math.max(0, Math.sin(t * 9 + i * 2)) * 7 : 0;
        const asa = noChao ? 0 : Math.sin(t * 16 + i) * 9;
        return (
          <g key={i} transform={`translate(${px},${py})`}>
            <ellipse cx={0} cy={-10} rx={15} ry={9} fill={COR.silhuetaMeio} />
            <circle cx={13} cy={-17 + bica} r={6.5} fill={COR.silhuetaMeio} />
            <path d={`M19,${-18 + bica} l7,2 l-7,2 Z`} fill={COR.silhuetaMeio} />
            <path d={`M-4,-14 Q-12,${-26 - asa} -22,${-20 - asa}`} stroke={COR.silhuetaMeio} strokeWidth={5} strokeLinecap="round" fill="none" />
            {noChao && <path d="M-3,-2 L-4,4 M4,-2 L5,4" stroke={COR.silhuetaMeio} strokeWidth={2} />}
          </g>
        );
      })}
    </svg>
  );
};

const SolDoClima: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  // "quando o sol nasceu": o sol cresce e esquenta
  const nasce = em("sol nasceu");
  const k = prog(t, nasce - 0.3, nasce + 0.9) * (1 - prog(t, 17.2, 19));
  return <div style={{ transform: `scale(${1 + k * 0.45})` }}><Sol raio={68} brilho={1 + k * 1.2} luz={k > 0 ? "#F7D98A" : COR.sol} /></div>;
};

const Fundo: React.FC = () => (
  <>
    <Camada z={30} nevoa={0}><div style={{ position: "absolute", left: 250, top: 330 }}><SolDoClima /></div></Camada>
    <Camada z={14}>
      <No x={-380} y={300}><Nuvem largura={560} /></No>
      <No x={420} y={390}><Nuvem largura={400} semente="n2" /></No>
      <No x={900} y={260}><Nuvem largura={480} semente="n3" /></No>
    </Camada>
    <Camada z={8}><Colina y={880} cor={COR.colinaLonge} amplitude={55} largura={9000} semente="longe" /></Camada>
    <Camada z={4}>
      <Colina y={985} cor={COR.colinaMeio} amplitude={30} largura={9000} semente="meio" />
      {[-700, -420, 520, 800, 1500, 2300, 2650, 3400, 3900, 4600].map((x, i) => (
        <No key={i} x={x} y={995}><Casa largura={110 + (i % 3) * 40} altura={90 + (i % 4) * 30} janelas={1 + (i % 2)} telhado={i % 3 === 0} /></No>
      ))}
    </Camada>
    <Camada z={2.2}>
      {[-520, -150, 380, 900, 1300, 1700, 2100, 2500, 2900, 3300, 3700, 4100, 4500].map((x, i) => (
        <No key={i} x={x} y={1085}><Arvore altura={150 + (i % 3) * 35} semente={"a" + i} /></No>
      ))}
      <FaixaNevoa y={1070} altura={160} forca={0.6} />
    </Camada>
  </>
);

const Parabola: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const sx = semeadorX(t);
  const anda = andando(t);
  const bob = anda ? Math.abs(Math.sin(t * 7)) * 7 : 0;
  const braco = 12 + lance(t) * 95;
  const sol = em("sol nasceu");
  return (
    <AbsoluteFill>
      <Ceu de="dia" para="dourado" mudanca={[sol - 0.3, sol + 1.2]} />
      <Palco camera={CAMERA}>
        <Fundo />
        <Camada z={1}>
          <Chao y={1150} />
          <TerraArada x0={-260} x1={420} y={1255} altura={70} />
          {/* caminho */}
          <Caminho x0={R.caminho - 420} x1={R.caminho + 720} y={1250} />
          <SementesNoChao x={R.caminho} t={t} aparecem={7.0} somem={em("comeram") + 0.1} />
          <Aves x={R.caminho} t={t} chegam={em("aves vieram") + 0.3} vao={9.6} />
          {/* pedras */}
          <No x={R.pedras + 190} y={1305}><Pedras largura={460} quantas={10} semente="pp" /></No>
          {[60, 190, 320].map((dx, i) => (
            <No key={i} x={R.pedras + dx} y={1275}>
              <Planta crescer={prog(t, em("Brotaram") + i * 0.12, em("Brotaram") + 0.8 + i * 0.12)} estado="seca" mudanca={prog(t, em("secaram") - 0.6, em("secaram") + 0.5)} altura={110} />
            </No>
          ))}
          {/* espinhos */}
          {[80, 200, 330].map((dx, i) => (
            <No key={i} x={R.espinhos + dx} y={1290}>
              <Planta crescer={0.8 * prog(t, 17.9 + i * 0.1, 18.8 + i * 0.1)} estado="sufocada" mudanca={prog(t, em("sufocaram"), em("sufocaram") + 0.8)} altura={120} />
            </No>
          ))}
          <No x={R.espinhos + 210} y={1305}><Espinhos largura={470} altura={170} crescer={0.2 + 0.8 * prog(t, em("cresceram"), em("cresceram") + 1.4)} /></No>
          {/* boa terra */}
          <Trigo x0={R.boa - 60} x1={R.boa + 760} y={1240} altura={190} profundidade={60} densidade={0.5} cor="#E2C178" corEscura="#CFA859" crescer={prog(t, em("cem"), em("cem") + 1.6)} semente="ouro" />
          <TerraArada x0={R.boa - 120} x1={R.boa + 700} y={1255} altura={80} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <No key={i} x={R.boa - 40 + i * 120} y={1290}>
              <Planta crescer={prog(t, em("boa terra") + i * 0.1, em("boa terra") + 1.0 + i * 0.1)} estado="fruto" mudanca={prog(t, em("deram fruto"), em("deram fruto") + 0.8)} altura={150} />
            </No>
          ))}
          <RaioDeLuz x={R.boa + 260} y={1300} largura={330} forca={prog(t, em("boa terra"), em("boa terra") + 1.2)} />
          <Particulas tipo="poeira" x0={R.boa - 200} x1={R.boa + 700} y0={900} y1={1300} quantas={26} de={em("deram fruto")} />
          {/* sementes no chão depois de cada lance */}
          <SementesNoChao x={R.pedras} t={t} aparecem={10.9} somem={11.9} n={6} />
          <SementesNoChao x={R.espinhos} t={t} aparecem={18.0} somem={18.6} n={6} />
          {/* o semeador */}
          <No x={sx} y={BASE - bob}>
            <Peao altura={320} olha={1} luz={1} pose={{ frente: braco, tras: anda ? 18 + Math.sin(t * 7) * 12 : 8, inclina: anda ? 3 : 0 }} />
          </No>
          {LANCES.map((l, i) => (
            <Particulas key={i} tipo="sementes" de={l - 0.05} ate={l + 1.5} x0={semeadorX(l) + 95} x1={semeadorX(l) + 640} y0={BASE - 230} y1={CHAO} quantas={14} semente={"l" + i} />
          ))}
          <Passaros de={0} ate={7} x0={-600} x1={700} y={480} quantos={4} />
        </Camada>
        <Camada z={0.55}>
          {/* primeiro plano: trigo perto da câmera (abre a cena como nas referências) */}
          <Trigo x0={-700} x1={700} y={1900} altura={300} profundidade={120} densidade={0.55} semente="frente" />
          <Particulas tipo="vento" x0={-900} x1={900} y0={1150} y1={1500} quantas={14} forca={0.7} />
        </Camada>
      </Palco>
      <Veu de="dia" para="dourado" mudanca={[sol - 0.3, sol + 1.2]} />
    </AbsoluteFill>
  );
};

const CENA_FINAL: Chave[] = [{ t: 38.8, x: 0, y: 960, zoom: 0.98 }, { t: 46, x: -40, y: 1010, zoom: 1.16 }];

const CenaFinal: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const chao = em("chão você");
  return (
    <AbsoluteFill>
      <Ceu de="entardecer" />
      <Palco camera={CENA_FINAL}>
        <Camada z={30} nevoa={0}><div style={{ position: "absolute", left: 230, top: 760 }}><Sol raio={95} luz="#F5CF8E" brilho={1.6} /></div></Camada>
        <Camada z={8}><Colina y={900} cor="#E2CFB4" amplitude={45} semente="f1" /></Camada>
        <Camada z={4}>
          <Colina y={995} cor="#D9C4A3" amplitude={25} semente="f2" />
          <No x={-430} y={1000}><Casa largura={120} altura={100} telhado /></No>
          <No x={380} y={1000}><Casa largura={150} altura={130} janelas={2} luz={0.6} /></No>
        </Camada>
        <Camada z={2.2}>
          {[-560, -260, 300, 620].map((x, i) => <No key={i} x={x} y={1085}><Arvore altura={160 + i * 15} semente={"fa" + i} /></No>)}
          <FaixaNevoa y={1070} altura={180} cor="#F1DEC4" forca={0.7} />
          <Passaros de={39} ate={46} x0={500} x1={-600} y={560} quantos={5} semente="pf" />
        </Camada>
        <Camada z={1}>
          <Chao y={1150} cor="#DCC6A2" corPerto="#CFB088" />
          <TerraArada x0={-600} x1={600} y={1290} altura={90} />
          <Trigo x0={-900} x1={900} y={1250} altura={170} profundidade={70} densidade={0.45} cor="#E2C178" corEscura="#CFA859" semente="ff" />
          <No x={-90} y={1360}>
            <Peao altura={330} olha={1} luz={1} pose={POSES.parado} coracao={prog(t, chao, chao + 0.7)} />
          </No>
          <Particulas tipo="poeira" x0={-500} x1={500} y0={900} y1={1350} quantas={30} de={38.8} />
        </Camada>
        <Camada z={0.55}><Trigo x0={-800} x1={800} y={1950} altura={280} profundidade={120} densidade={0.5} cor="#D9B877" corEscura="#C49C55" semente="ff2" /></Camada>
      </Palco>
      <Veu de="entardecer" />
    </AbsoluteFill>
  );
};

const Diagrama: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const casos = em("todos os casos");
  const chao = em("foi o chão") + 0.5;
  const chaos: [string, string, number][] = [["ave", "caminho", 180], ["pedra", "pedras", 410], ["espinho", "espinhos", 670], ["terra", "boa terra", 900]];
  return (
    <AbsoluteFill>
      <FundoLiso />
      <IconeCirculo x={540} y={600} r={64} icone="semente" de={em("semente era")} rotulo="a semente" ativo={em("semente era")} ativoAte={casos} />
      <TextoDiagrama x={540} y={745} texto="= a palavra" destaque de={em("a palavra")} />
      {chaos.map(([icone, rotulo, x], i) => (
        <React.Fragment key={i}>
          <Seta x0={540} y0={790} x1={x} y1={985} de={casos - 0.3 + i * 0.15} tracejada apaga={i < 3 ? chao : undefined} />
          <IconeCirculo x={x} y={1045} r={52} icone={icone} de={casos + i * 0.18} rotulo={rotulo} apaga={i < 3 ? chao : undefined} ativo={i === 3 ? chao : undefined} rotuloDestaque={i === 3 && t > chao} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const repare = em("Repare");
  const coracao = em("E o chão é");
  const pergunta = em("Por isso");
  const diagramaO = faixa(t, repare - 0.2, coracao + 0.2, 0.6, 0.01);
  return (
    <AbsoluteFill style={{ background: COR.pergaminho }}>
      {t < repare + 0.6 && <Parabola />}
      {diagramaO > 0 && <AbsoluteFill style={{ opacity: diagramaO }}><Diagrama /></AbsoluteFill>}
      <CartaoEnfase de={coracao - 0.15} ate={pergunta + 0.5} />
      <Portal de={pergunta - 0.25} dur={1.2} x={540} y={980}><CenaFinal /></Portal>

      {/* ── frases de destaque (só os momentos-chave; a legenda embaixo carrega a narração inteira) ── */}
      <Rotulo texto="mateus 13 · 3" de={0.3} ate={2.6} />
      <Titulo texto="Um semeador / saiu para _semear_" de={0.2} ate={2.9} />
      <Titulo texto="sem *raiz*, / ~secaram~" de={em("sem raiz")} ate={17.0} />
      <Rotulo texto="por um" de={em("cem")} ate={28.2} />
      <Lista itens={[{ texto: "cem" }, { texto: "sessenta" }, { texto: "trinta" }]} de={em("cem")} ate={28.2} x={330} />
      <Titulo texto="o que mudou / foi o (chão)" de={em("O que mudou")} ate={em("Jesus") + 0.3} />
      <Titulo texto="o chão é o / _coração_ / de quem ouve" de={coracao} ate={pergunta - 0.05} tamanho={92} y={760} />
      <Titulo texto="que tipo de _chão_ / você tem sido?" de={em("que tipo")} ate={FIM_FALA} />

      <Legenda escondida={[[FIM_FALA, DURACAO]]} />
      <Assinatura de={FIM_FALA} />

      {/* ── som ── */}
      <Audio src={staticFile("audio/narracao.wav")} />
      <Audio src={staticFile("audio/trilha-ambiente.wav")} volume={(f) => 0.9 * (1 - prog(f / 30, DURACAO - 2.5, DURACAO))} />
      {[repare - 0.2, pergunta - 0.25].map((s, i) => (
        <Sequence key={i} from={Math.round(s * 30)} durationInFrames={45}><Audio src={staticFile("audio/swish.wav")} volume={0.18} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
