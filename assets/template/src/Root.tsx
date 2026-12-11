import React from "react";
import { Composition } from "remotion";
import { DURACAO, Video } from "./Video";
import { Catalogo, DURACAO_CATALOGO } from "./Catalogo";

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} width={1080} height={1920} fps={30} durationInFrames={Math.round(DURACAO * 30)} />
    <Composition id="Catalogo" component={Catalogo} width={1080} height={1920} fps={30} durationInFrames={Math.round(DURACAO_CATALOGO * 30)} />
  </>
);
