// Catálogo: todas as peças da biblioteca numa cena só, para conferir o desenho.
// Rode: node scripts/quadros.mjs --comp Catalogo 1 5 9
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COR } from "./tema";
import { Camada, No, Palco } from "./palco/Palco";
import { Ceu } from "./palco/Clima";
import { Chao, Colina, Caminho, Espinhos, FaixaNevoa, Pedras, TerraArada } from "./mundo/Terreno";
import { Arvore, Planta, Trigo } from "./mundo/Vida";
import { Nuvem, Particulas, Passaros, RaioDeLuz, Sol } from "./mundo/Ar";
import { Casa, Templo } from "./mundo/Construcoes";
import { POSES, Peao } from "./figuras/Peao";
import { Multidao } from "./figuras/Multidao";
import { CirculoDesenhado, FundoLiso, IconeCirculo, Seta, TextoDiagrama } from "./diagramas/Diagrama";
import { prog } from "./tempo";

export const DURACAO_CATALOGO = 12;

export const Catalogo: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const diag = prog(t, 7, 7.6);
  return (
    <AbsoluteFill>
      <Ceu />
      <Palco camera={[{ t: 0, x: -300, y: 960, zoom: 1 }, { t: 6.5, x: 300, y: 960, zoom: 1 }]}>
        <Camada z={30} nevoa={0}><div style={{ position: "absolute", left: 230, top: 330 }}><Sol nasce={0} /></div></Camada>
        <Camada z={12}><No x={-400} y={330}><Nuvem /></No><No x={500} y={420}><Nuvem largura={420} semente="n2" /></No></Camada>
        <Camada z={8}><Colina y={900} cor={COR.colinaLonge} amplitude={60} semente="a" /></Camada>
        <Camada z={4}>
          <Colina y={1000} cor={COR.colinaMeio} amplitude={35} semente="b" />
          <No x={-500} y={1000}><Templo largura={380} altura={260} /></No>
          <No x={60} y={1000}><Casa largura={180} altura={150} telhado /></No>
          <No x={300} y={1000}><Casa largura={140} altura={200} janelas={1} andares={2} luz={1} /></No>
          <No x={-150} y={1004}><Arvore altura={170} /></No>
        </Camada>
        <Camada z={2}><Passaros de={0} ate={7} y={520} /><FaixaNevoa y={1080} /></Camada>
        <Camada z={1}>
          <Chao y={1150} />
          <Caminho x0={-900} x1={-200} y={1230} />
          <No x={0} y={1260}><Pedras /></No>
          <No x={420} y={1270}><Espinhos /></No>
          <TerraArada x0={600} x1={1100} y={1280} />
          <No x={-760} y={1340}><Peao altura={330} luz={1} segura="cajado" pose={POSES.parado} /></No>
          <No x={-450} y={1340}><Peao altura={330} pose={POSES.aponta} olha={-1} halo={1} /></No>
          <No x={-150} y={1340}><Peao altura={330} pose={POSES.ergue} coracao={1} /></No>
          <No x={180} y={1340}><Peao altura={330} fantasma pose={POSES.oferece} /></No>
          <No x={720} y={1330}><Planta crescer={1} /></No><No x={820} y={1330}><Planta estado="seca" /></No><No x={920} y={1330}><Planta estado="fruto" /></No>
          <Multidao x0={1000} x1={1500} y={1500} quantas={10} surge={1} halos={[3]} />
          <RaioDeLuz x={-150} y={1340} forca={0.7} />
          <Particulas tipo="poeira" x0={-500} x1={500} y0={900} y1={1300} />
        </Camada>
        <Camada z={0.6}><Trigo x0={-1400} x1={1600} y={1820} altura={260} profundidade={160} /><Particulas tipo="vento" y0={1300} y1={1700} /></Camada>
      </Palco>
      <AbsoluteFill style={{ opacity: diag }}>
        {diag > 0 && <>
          <FundoLiso />
          <IconeCirculo x={300} y={700} icone="sol" de={7.4} rotulo="Sua direção" apaga={9.5} />
          <IconeCirculo x={780} y={700} icone="pessoa" de={7.9} rotulo="nossos desejos" ativo={8.6} />
          <Seta x0={370} y0={700} x1={530} y1={700} de={8.2} />
          <CirculoDesenhado x={540} y={1100} r={170} de={9} cor={COR.ouroClaro} />
          <IconeCirculo x={540} y={1100} icone="coracao" de={9.5} r={70} ativo={10} />
          <TextoDiagrama x={540} y={870} texto="circunstâncias" destaque de={9.6} />
        </>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
