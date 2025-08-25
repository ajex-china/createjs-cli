import createjs from "createjs-ts";
import AdobeAn from "./fla/fla1/assets";

console.log("当前环境为：", import.meta.env.VITE_APP_ENV); // 当前环境

let canvas: any, stage: createjs.Stage, lib: any;
let f1_adobeAn: any = AdobeAn;
const init = () => {
  canvas = document.getElementById("canvas");
  stage = new createjs.Stage(canvas);
  createjs.Ticker.timingMode = createjs.Ticker.RAF;
  createjs.Ticker.addEventListener("tick", stage);

  loadFLA(); //加载FLA
};
const loadFLA = () => {
  let comp = f1_adobeAn.getComposition("B60F414DB31D4947B19C3E30B57C6C28"); //fla导出的html中获取
  lib = comp.getLibrary();
  let loader = new createjs.LoadQueue(false);
  loader.addEventListener("fileload", function (evt: createjs.Event) {
    handleFileLoad(evt, comp);
  });
  loader.addEventListener("complete", function (evt: createjs.Event) {
    handleComplete(evt, comp);
  });
  lib = comp.getLibrary();
  loader.loadManifest(lib.properties.manifest);
};
const handleFileLoad = (evt: createjs.Event, comp: any) => {
  let images = comp.getImages();
  if (evt && evt.item.type == "image") {
    images[evt.item.id] = evt.result;
  }
};
const handleComplete = (evt: createjs.Event, comp: any) => {
  lib = comp.getLibrary();
  //处理纹理
  let ss = comp.getSpriteSheet();
  let queue = evt.target;
  let ssMetadata = lib.ssMetadata;
  for (let i = 0; i < ssMetadata.length; i++) {
    ss[ssMetadata[i].name] = new createjs.SpriteSheet({
      images: [queue.getResult(ssMetadata[i].name)],
      frames: ssMetadata[i].frames,
    });
  }

  initComplete(); // init结束
};
const initComplete = () => {
  let mc = new lib.mc();
  mc.y = 200;
  stage.addChild(mc);
};
init();
